(ns itonami.legal-entity.natural-person-test
  "AWAI-4188。個人（自然人・個人事業主）がどのソースからも法人レコードにならないこと（ZB19-021）と、
  利用条件が未確認のソースを :implemented に書き換えても動かないこと（ZB19-022）の負の対照。
  架空データだけを使う。氏名の代わりに、出力に現れてはならない目印 `person` を入れる。"
  (:require [clojure.edn :as edn]
            [clojure.string :as str]
            [clojure.test :refer [deftest is testing]]
            [itonami.legal-entity.br-cnpj :as br-cnpj]
            [itonami.legal-entity.collect :as collect]
            [itonami.legal-entity.fixtures :as fx]))

(def catalog (edn/read-string (slurp "sources/catalog.edn")))
(def person "FIKTIVPERSON")

(defn- with-form [m ks forms] (map #(assoc-in m ks %) forms))
(defn- csv [m] (into {} (map (fn [[k v]] [k (str v)])) m))

(def cases
  "ソース → {:company 法人の 1 件, :skip 除外すべき個人の件, :undecidable 個人かどうか判定できず拒否すべき件,
  :extra 法人の件に混ざった個人の項目（レコードに現れてはならない）}。
  :company が通ることを確かめるので、個人の件が別の理由で落ちて合格することはない。"
  (let [gleif (fx/gleif-record {:attributes {:entity {:legalName {:name person}}}})
        no {:organisasjonsnummer "999000002" :navn person :organisasjonsform {:kode "AS"}}
        fi {:businessId {:value "9990003-2"} :names [{:type "1" :version 1 :name person}] :status "2"
            :companyForms [{:type "16" :version 1}]}
        cz {:ico "99900009" :obchodniJmeno person :pravniForma "112"}
        ee {"ariregistri_kood" "99999999" "nimi" person "ettevotja_oiguslik_vorm" "Osaühing" "ettevotja_staatus" "R"}
        fr {"siren" "999900012" "statutDiffusionUniteLegale" "O" "denominationUniteLegale" person
            "categorieJuridiqueUniteLegale" "5599" "etatAdministratifUniteLegale" "A"}
        us {:cik "0009990001" :entityType "operating" :name person}
        au {:ABN {:value "99900000180" :status "ACT"} :EntityType {:EntityTypeInd "PRV"}
            :MainEntity {:NonIndividualName {:NonIndividualNameText person}}}
        br {:cnpj-base "99900007" :razao-social person :natureza-juridica "2062"}
        gb {"CompanyNumber" "ZZ999999" "CompanyName" "FICTIONAL LTD" "CompanyStatus" "Active"}
        ca {"Corporation number" "9990001" "Corporate name - form 1" "FICTIONAL INC." "Status" "Active"}
        il {"מספר חברה" "999999999" "שם חברה" "חברה בדויה" "סוג תאגיד" "חברה פרטית" "סטטוס חברה" "פעילה"}
        jp {:corporate-number "8990000000001" :process "01" :name "架空商事株式会社" :kind "301" :hihyoji "0"
            :update-date "2026-11-02" :latest "1"}]
    {:gleif {:company gleif
             :skip (with-form gleif [:attributes :entity :category] ["SOLE_PROPRIETOR"])
             :undecidable (with-form gleif [:attributes :entity :category] [nil "" "sole_proprietor" "NEW"])}
     :no-brreg {:company no
                :skip (with-form no [:organisasjonsform :kode] ["ENK" "PERS" "BO" "KBO" "TVAM" "IKJP"])
                :undecidable [(dissoc no :organisasjonsform) (assoc-in no [:organisasjonsform :kode] "")]}
     :fi-prh {:company fi
              :skip [(assoc fi :companyForms [{:type "26" :version 1}]) (dissoc fi :companyForms)
                     (assoc fi :companyForms [{:type "16" :version 1 :endDate "2020-01-01"}])]}
     :cz-ares {:company cz
               :skip (with-form cz [:pravniForma] ["100" "101" "102" "103" "104" "105" "106" "107" "108" "424" "425" " 101 "])
               :undecidable (with-form cz [:pravniForma] [nil "" 101])}
     :ee-ariregister {:company ee
                      :skip (with-form ee ["ettevotja_oiguslik_vorm"]
                              ["Füüsilisest isikust ettevõtja" "füüsilisest isikust ettevõtja" "FIE"
                               "Fu\u0308u\u0308silisest isikust ettevo\u0303tja"])
                      :undecidable (with-form ee ["ettevotja_oiguslik_vorm"] [nil "" " "])}
     :fr-sirene {:company fr
                 :skip (concat (with-form fr ["categorieJuridiqueUniteLegale"] ["1000" "1100" "1900"])
                               [(assoc fr "nomUniteLegale" person) (assoc fr "prenom1UniteLegale" person)
                                (assoc fr "nomUsageUniteLegale" person) (assoc fr "statutDiffusionUniteLegale" "P")])
                 :undecidable (with-form fr ["categorieJuridiqueUniteLegale"] [nil "" " "])}
     :us-sec-edgar {:company us
                    :skip (with-form us [:entityType] ["other" "investment" "" nil "Operating"])}
     :au-abr {:company au
              :skip (concat (with-form au [:EntityType :EntityTypeInd] ["IND" "DIT" "PTR" "" nil])
                            [(assoc au :LegalEntity {:IndividualName {:FamilyName person}})])}
     :br-cnpj {:company br
               :skip (with-form br [:natureza-juridica] ["2135" "213-5" "4014" "4022" "4081" "4090" "409-0" "4120"])
               :undecidable (with-form br [:natureza-juridica] [nil "" " "])
               :extra {:nome-socio person :cpf person :telefone person :email person :razao-social "FICTICIA LTDA"}}
     ;; 会社だけの登記。個人の行はないので、役員などの列が混ざってもレコードに出ないことを確かめる。
     :gb-companies-house {:company gb :extra {"OfficerName" person "PSC.Name" person}}
     :il-rasham {:company il
                 :skip (with-form il ["סוג תאגיד"] ["עוסק מורשה" "שותפות כללית"])
                 :undecidable (with-form il ["סוג תאגיד"] [nil "" " "])
                 :extra {"אצל" person "תאור חברה" person "מטרת החברה" person}}
     :ca-ised {:company ca :extra {"Director name" person "Minimum number of directors" person}}
     ;; 法人番号は個人に付かない。個人番号（12 桁）は法人番号として通らない。
     :jp-nta {:company jp :undecidable [(assoc jp :corporate-number "999000000001")
                                        (assoc jp :kind "") (assoc jp :kind "100")]
              :extra {:close-cause person :address-image-id person}}}))

(def normalizers
  (assoc (into {} (map (fn [[id {:keys [parse]}]] [id parse])) collect/parsers)
         :jp-nta itonami.legal-entity.jp-nta/normalize
         :br-cnpj br-cnpj/normalize))

(deftest every-source-has-a-natural-person-case
  (is (= (set (keys normalizers)) (set (keys cases)))
      "parser を足したら、個人を取り込まないことの負の対照も足す"))

(deftest natural-persons-never-become-records
  (doseq [[id {:keys [company skip undecidable extra]}] cases
          :let [f (normalizers id)]]
    (testing (name id)
      (is (map? (:record (f company))) (str "正の対照: 法人は通る " (pr-str (f company))))
      (is (or (seq skip) (seq undecidable) extra))
      (doseq [x skip]
        (is (string? (:skip (f x))) (pr-str x))
        (is (nil? (:record (f x))) (pr-str x))
        (is (not (str/includes? (pr-str (f x)) person)) "除外の理由に氏名を書かない"))
      (doseq [x undecidable]
        (is (string? (:reject (f x))) (pr-str x))
        (is (nil? (:record (f x))) (pr-str x))
        (is (not (str/includes? (pr-str (f x)) person)) "拒否の理由に氏名を書かない"))
      (when extra
        (let [r (f (merge company extra))]
          (is (map? (:record r)))
          (is (not (str/includes? (pr-str r) person))))))))

(deftest collect-keeps-natural-persons-out
  (doseq [id [:gleif :no-brreg :fi-prh :cz-ares :us-sec-edgar :au-abr]
          :let [{:keys [company skip undecidable]} (cases id)
                res (collect/collect catalog id (concat [company] skip undecidable))]]
    (is (= [1 (count skip) (count undecidable)]
           [(count (:records res)) (count (:skipped res)) (count (:rejected res))])
        (name id))))

;; --- ZB19-022 -------------------------------------------------------------

(defn- flip [id terms]
  (map #(if (= id (:id %)) (assoc % :status :implemented :terms-verified-on terms) %) catalog))

(deftest an-unverified-source-cannot-be-switched-on
  (let [calls (atom 0)
        spy {:input :maps :parse (fn [_] (swap! calls inc) {:record {}})}
        unverified (map :id (filter #(nil? (:terms-verified-on %)) catalog))]
    (is (some #{:br-cnpj} unverified))
    ;; parser があっても動かない。止めているのが parser の不在ではなく利用条件であることを示す。
    (with-redefs [collect/parsers (into collect/parsers (map (fn [id] [id spy])) unverified)]
      (doseq [id unverified
              terms [nil false "" " " "未確認" "2026-13-01" "2026-11" :verified true]]
        (is (= {:source id :error "利用条件が未確認のソース"} (collect/collect (flip id terms) id [{}]))
            (pr-str id terms)))
      (is (zero? @calls) "parser を 1 度も呼ばない")
      (testing "正の対照: 確認日があれば同じ経路で動く"
        (is (= 1 (count (:records (collect/collect (flip :br-cnpj "2026-12-25") :br-cnpj [{}])))))
        (is (= 1 @calls))))))

(deftest catalog-never-ships-an-implemented-source-without-terms
  (doseq [e catalog]
    (is (contains? #{:implemented :planned} (:status e)) (pr-str (:id e)))
    (when (= :implemented (:status e))
      (is (= {:source (:id e) :records [] :skipped [] :rejected []} (collect/collect catalog (:id e) []))
          (pr-str (:id e))))))

(deftest br-cnpj-stays-planned
  (is (= :planned (:status (first (filter #(= :br-cnpj (:id %)) catalog)))))
  (let [line "\"99900007\";\"FICTICIA LTDA\";\"2062\";\"49\";\"0,00\";\"01\";\"\""]
    (is (map? (:record (br-cnpj/parse-line line))) "正の対照: parser は読める行")
    (is (= {:source :br-cnpj :error "未実装のソース"} (collect/collect catalog :br-cnpj [line]))
        "parser はあるが、catalog が :planned なので動かない")))
