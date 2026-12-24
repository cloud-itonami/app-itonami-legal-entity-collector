(ns itonami.legal-entity.il-rasham
  "イスラエル 会社登記官（רשם החברות）の会社一覧（data.gov.il の ica_companies、CSV）1 行を正規化する。
  列名は CKAN datastore_search の fields（limit=0、行は 0 件）で 2026-12-25 に確認。会社のデータは取得していない。
  利用条件は https://data.gov.il/he/terms-of-use の「רישיון לשימוש במאגרי המידע」（2025-08-30 更新、2026-12-25 確認）：
  複製・配布・派生物の作成と商用利用を認め、出典の表示を求める。個人のプライバシーを損なう利用
  （他の情報との突き合わせを含む）は禁止。
  状態の語はデータセットの説明文にある列挙から取った。一覧にない語は :unknown とし、原文を
  :entity/status-detail に残す。
  「אצל」（気付。個人名が入りうる）と、会社の説明・目的・違反などの列は読まない。
  日付の書式は実データで確かめていない。DD/MM/YYYY と YYYY-MM-DD だけを読み、それ以外は拒否する
  （黙って落とすと、書式の思い違いに気づけないため）。"
  (:require [clojure.string :as str]
            [itonami.legal-entity.ids :as ids]
            [itonami.legal-entity.schema :as schema]))

(def attribution
  "Source: Israeli Corporations Authority (Ministry of Justice), Registrar of Companies, via data.gov.il (https://data.gov.il/he/datasets/ministry_of_justice/ica_companies), Data.Gov.il database licence. Modified by Awai Network.")

(def statuses
  {"פעילה" :active
   "פעילה זמנית" :active
   "פעילה/בפירוק - בכינוס נכסים" :inactive
   "פעילה/בפירוק - הליך פשרה או הסדר/פירוק זמני" :inactive
   "בפרוק מרצון" :inactive
   "בפרוק ע\"י בימ\"ש" :inactive
   "מחוקה" :closed
   "מחוסלת מרצון" :closed
   "חיסול ע\"י בימ\"ש" :closed
   "מחוסלת עקב מיזוג" :closed
   "נגרעה מהמרשם" :closed})

(defn- field [m k]
  (let [v (get m k)]
    (when (and (string? v) (not (str/blank? v))) (str/trim v))))

(defn- not-a-company?
  "個人事業（עוסק）と組合（שותפות）。会社の一覧には載らないはずだが、混ざっても取り込まない。"
  [kind]
  (boolean (re-find #"עוסק|שותפות" kind)))

(defn- iso-date [s]
  (let [[_ d m y] (re-matches #"(\d{2})/(\d{2})/(\d{4})" s)
        iso (if d (str y "-" m "-" d) s)]
    (when (ids/iso-date? iso) iso)))

(defn normalize [m]
  (let [number (field m "מספר חברה")
        kind (field m "סוג תאגיד")
        status (field m "סטטוס חברה")
        registered (field m "תאריך התאגדות")
        street (str/join " " (keep #(field m %) ["שם רחוב" "מספר בית"]))]
    (cond
      (nil? kind) {:reject "סוג תאגיד がない（会社かどうか判定できない）"}
      (not-a-company? kind) {:skip "個人事業・組合（会社ではない）"}
      (and registered (nil? (iso-date registered))) {:reject "תאריך התאגדות を日付として読めない"}
      :else
      (let [address (cond-> {:country "IL"}
                      (field m "שם רחוב") (assoc :street street)
                      (field m "שם עיר") (assoc :locality (field m "שם עיר"))
                      (field m "מיקוד") (assoc :postal-code (field m "מיקוד")))
            r (cond-> {:entity/id (str "il-rasham:" number)
                       :entity/jurisdiction "IL"
                       :entity/name (field m "שם חברה")
                       :entity/identifiers [{:scheme :il-company-number :value number}]
                       :entity/status (get statuses status :unknown)
                       :entity/legal-form {:scheme :il-corporation-type
                                           :code (or (field m "קוד סוג חברה") kind) :label kind}
                       :source {:id :il-rasham :attribution attribution :modified? true}}
                (field m "שם באנגלית") (assoc :entity/name-en (field m "שם באנגלית"))
                status (assoc :entity/status-detail status)
                registered (assoc :entity/registered-on (iso-date registered))
                ;; מדינה が別の国のときは国を推定せず、住所を載せない
                (and (> (count address) 1) (contains? #{nil "ישראל"} (field m "מדינה")))
                (assoc :entity/address address))
            ps (schema/problems r)]
        (if (seq ps) {:reject (str/join "; " ps)} {:record r})))))
