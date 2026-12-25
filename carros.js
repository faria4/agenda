/* Catálogo de carros da Garagem (veio do jogo Revenda).
   nome | potência (hp) | motor | anos | preço de mercado em US$ | n=novo, m=usado | 12 notas (a=10) | facilidade de venda | carroceria | marca */
const CARROS=(()=>{
const RAW=`Toyota Corolla|196|2.0 + elétrico|2023-2026|24975|n|296399aa6373|10|sedan|Toyota
Volkswagen Polo|114|1.0 T|2018-2026|24000|n|266488785363|8|hatch|Volkswagen
Fiat Grande Panda Hybrid|110|1.2 T + elétrico|2025-2026|25000|n|355358696363|7|hatch|Fiat
Dacia Sandero Stepway|155|1.8 + elétrico|2025-2026|24500|n|475339896452|8|hatch|Renault
Honda Civic e:HEV|200|2.0 + elétrico|2022-2026|30445|n|287599997374|9|sedan|Honda
Toyota Land Cruiser 300 GR Sport|309|V.6 (2)Td|2022-2026|95000|n|aa8495a39878|8|suvg|Toyota
Jeep Wrangler 4xe High Altitude|375|2.0 T + elétrico|2023-2025|67795|n|a55454466567|6|jeep|Jeep
Toyota Hilux SRX Plus|204|2.8 Td|2021-2026|45000|n|995287a57a55|9|pickup|Toyota
Fiat Toro Ranch|200|2.2 Td|2024-2026|38000|n|767376667764|7|pickup|Fiat
Ford F-150 Raptor R|730|V.8 SC|2023-2026|114150|n|a77873619889|5|pickup|Ford
Renault 5 e-Tech|150|Elétrico|2024-2026|29000|n|1565797a4286|7|hatch|Renault
BYD Seal 06 EV|322|Elétrico|2025-2026|15270|n|1376897a7393|6|sedan|BYD
Volkswagen ID.Buzz|295|Elétrico|2024-2025|59995|n|22839858a687|4|van|Volkswagen
Toyota Corolla Touring Sports|196|2.0 + elétrico|2023-2026|36000|n|28739aaa9573|7|wagon|Toyota
Audi RS6 Performance Avant|630|V.8 (2)T + elétrico|2023-2025|126600|n|339992629599|6|wagon|Audi
Volkswagen Golf 8 GTi|265|2.0 T|2021-2026|34590|n|267896666386|8|hatch|Volkswagen
Toyota GR Yaris|280|1.6 T|2024-2026|58000|n|394a76953268|7|hatch|Toyota
Honda Civic Type-R|320|2.0 T|2023-2026|46895|n|196a87957378|8|hatch|Honda
Chevrolet Camaro SS Convertible|455|V.8|2019-2024|53300|n|176875623267|5|conv|Chevrolet
Chevrolet Corvette C8 Stingray|495|V.8|2020-2026|70000|n|1a6975732279|7|super|Chevrolet
Acura TLX Type S|355|V.6 T|2021-2025|58050|n|258797836376|5|sedan|Acura
Mercedes-Benz S 580e|576|V.8 + elétrico|2023-2025|128200|n|12a6a15693aa|4|sedan|Mercedes-Benz
Maserati Quattroporte|424|V.6|2017-2023|105000|n|118771228369|2|sedan|Maserati
BMW M5 V10|500|V.10|2005-2010|28387|m|177971118349|4|sedan|BMW
Ferrari F8 Tributo|710|V.8 (2)T|2020-2023|334934|m|195a7162118a|5|super|Ferrari
Bugatti Chiron Sport|1479|W.16 (4)T|2018-2021|3344286|m|198a7171118a|2|hyper|Bugatti
Koenigsegg Jesko|1603|V.8 (2)T|2022-2025|3000000|m|1a4a7161119a|2|hyper|Koenigsegg
Renault Kangoo|130|1.3 T|2021-2026|27000|n|256178779852|6|furg|Renault
Toyota Supra MK4|325|IN.6 (2)T|1993-1998|98150|m|1a594593322a|7|coupe|Toyota
BMW M3 E92|420|V.8|2008-2013|33726|m|186973425248|7|coupe|BMW
Fiat Abarth 124 Spider|184|1.4 T|2016-2020|30000|n|165866562256|4|conv|Fiat
Audi TT-RS Roadster|407|2.5 T|2017-2022|78000|n|266874652278|4|conv|Audi
BMW 430i Cabriolet|255|2.0 T|2021-2026|61000|n|258785654387|6|conv|BMW
BMW M4 Competition Convertible|530|IN.6 (2)T|2021-2026|102000|n|267983534389|5|conv|BMW
Jaguar F-Type R Convertible|575|V.8 SC|2020-2024|112000|n|137972322279|4|conv|Jaguar
Maserati GranCabrio Trofeo|590|V.6 (2)T|2024-2026|205000|n|12887222328a|3|conv|Maserati
Chevrolet Corvette C8 Convertible|495|V.8|2020-2026|77000|n|196975732279|6|spider|Chevrolet
BMW M6 Convertible|560|V.8 (2)T|2012-2018|46000|m|157872325369|3|conv|BMW
Audi RS6 Avant V10|580|V.10|2008-2010|45000|m|278881219459|3|wagon|Audi
BMW M5 V10 Touring|510|V.10|2007-2010|55000|m|187971119449|4|wagon|BMW
Audi R8 Quattro Spyder|620|V.10|2016-2023|205000|n|186973612279|5|spider|Audi
Lexus IS 500 F-Sport V8|471|V.8|2022-2025|61000|n|18889693a377|5|sedan|Lexus
Aston Martin V12 Vantage Roadster|700|V.12 (2)T|2022-2023|330000|m|176971311169|2|conv|Aston Martin
Ferrari 12Cilindri|830|V.12|2025-2026|435000|m|197a8161229a|4|coupe|Ferrari
Ferrari Purosangue|725|V.12|2023-2026|520000|m|598881617399|4|suv|Ferrari
BMW i7 xDrive60|536|Elétrico|2023-2026|106000|n|12a69658948a|3|sedan|BMW
BMW i4 M50|536|Elétrico|2022-2026|70000|n|238896686387|5|fast|BMW
Volkswagen ID.Polo|211|Elétrico|2026-2026|29000|n|156588795374|7|hatch|Volkswagen
Renault Megane e-Tech|221|Elétrico|2022-2026|40000|n|146698795385|5|hatch|Renault
Renault 4 e-Tech|150|Elétrico|2025-2026|34000|n|356479796485|6|suv|Renault
Fiat 500e La Prima|118|Elétrico|2021-2026|32500|n|134478692166|5|mini|Fiat
Maserati GranTurismo Folgore|760|Elétrico|2024-2026|195000|n|119a84473289|2|coupe|Maserati
BYD Sealion 07 EV|530|Elétrico|2024-2026|30000|n|348898798594|6|suvc|BYD
Acura ZDX Type S|500|Elétrico|2024-2025|74000|n|318796678485|3|suv|Acura
Toyota bZ4X|343|Elétrico|2023-2026|40000|n|437499899574|5|suv|Toyota
Toyota Yaris Hybrid|130|1.5 + elétrico|2020-2026|26000|n|28438a9a4263|9|hatch|Toyota
Renault Clio e-Tech|160|1.6 + elétrico|2020-2026|24000|n|256488695374|8|hatch|Renault
Fiat Tipo Hybrid|130|1.5 + elétrico|2022-2026|25500|n|246378687452|6|hatch|Fiat
Renault Duster Hybrid|158|1.8 + elétrico|2024-2026|28500|n|765268887554|8|suv|Renault
Toyota RAV4 GR-Sport|320|2.5 + elétrico|2025-2026|48000|n|697698a98675|9|suv|Toyota
Toyota Land Cruiser FJ|163|2.7|2026-2026|32000|n|a95288a46657|8|jeep|Toyota
Ford Bronco Raptor|418|V.6 (2)T|2022-2026|80000|n|a86774526678|6|jeep|Ford
Land Rover Defender Octa V8|635|V.8 (2)T + elétrico|2025-2026|155000|n|a4989232879a|4|jeep|Land Rover
Jeep Wrangler Moab 392|470|V.8|2021-2025|82000|n|a75553425568|5|jeep|Jeep
Acura MDX Type S|355|V.6 T|2022-2026|75000|n|458697839586|6|suv|Acura
Ford Ranger Raptor|288|V.6 (2)Td|2022-2026|57000|n|a76775557867|7|pickup|Ford
Ford F-150 Platinum|430|V.6 (2)T + elétrico|2021-2026|78000|n|779385459a97|7|pickup|Ford
Toyota Tundra Capstone|437|V.6 (2)T + elétrico|2022-2026|80000|n|889396749a87|7|pickup|Toyota
Chevrolet Silverado High Country|420|V.8|2022-2026|71000|n|768385539a86|6|pickup|Chevrolet
Toyota Tacoma TRD Pro|326|2.4 + elétrico|2024-2026|65000|n|aa5586957876|8|pickup|Toyota
Renault Grand Kangoo e-Tech|121|Elétrico|2023-2026|38000|n|13617988a963|4|furg|Renault
Volkswagen ID.Buzz GTX|340|Elétrico|2025-2026|75000|n|22859758a688|4|van|Volkswagen
Toyota Sienna XSE|243|2.5 + elétrico|2021-2026|46000|n|3983989aa774|8|van|Toyota
Toyota Vellfire|250|2.5 + elétrico|2023-2026|60000|n|29a397989598|6|van|Toyota
BMW M5 Touring|727|V.8 (2)T + elétrico|2025-2026|125000|n|24999254959a|5|wagon|BMW
BMW M3 Competition Touring|510|IN.6 (2)T|2022-2026|100000|n|277a93538489|7|wagon|BMW
Volkswagen Golf 8 R Estate|333|2.0 T|2021-2026|56000|n|367895668486|6|wagon|Volkswagen
Volkswagen Golf 8 R|333|2.0 T|2021-2026|49000|n|367995666387|8|hatch|Volkswagen
Volkswagen Polo GTi|207|2.0 T|2018-2025|33000|n|256787675365|6|hatch|Volkswagen
Hyundai i20 N|204|1.6 T|2021-2024|30000|n|264877774255|6|hatch|Hyundai
Fiat Abarth 695 Competizione|184|1.4 T|2019-2024|31000|n|153757662146|5|hatch|Fiat
Honda Civic Si|200|1.5 T|2022-2026|31495|n|286897887375|8|sedan|Honda
Acura Integra Type S|320|2.0 T|2024-2026|54000|n|187987957377|6|hatch|Acura
Toyota GR Corolla|304|1.6 T|2023-2026|40000|n|385987955367|8|hatch|Toyota
Honda Civic Type R EK9|185|1.6|1997-2000|34000|m|194948874128|7|hatch|Honda
Honda Civic Type R FD2|225|2.0|2007-2010|38000|m|194957865138|6|sedan|Honda
Acura NSX Type S|600|V.6 (2)T + elétrico|2022-2022|225000|m|1a7a8393218a|4|super|Acura
Chevrolet Camaro ZL1|650|V.8 SC|2017-2024|72100|n|185a74513268|6|coupe|Chevrolet
Chevrolet Corvette C8 Z06|670|V.8|2023-2026|119695|n|195a7472227a|7|super|Chevrolet
Lexus LS 500h|354|V.6 + elétrico|2018-2026|115000|n|14a4a6a78398|3|sedan|Lexus
Mercedes-Maybach S 680|621|V.12 (2)T|2021-2026|245000|n|13a5a15183aa|3|sedan|Mercedes-Benz
Maserati MCPura|621|V.6 (2)T|2025-2026|245000|n|126a7232228a|2|super|Maserati
Ferrari 296 Speciale|880|V.6 (2)T + elétrico|2025-2026|460000|m|1a4a8164119a|5|super|Ferrari
Ferrari SF90 Stradale|986|V.8 (2)T + elétrico|2020-2024|430000|m|155a8154119a|4|super|Ferrari
Ferrari F80|1200|V.6 (2)T + elétrico|2025-2026|3900000|m|1a4a814111aa|2|hyper|Ferrari
Bugatti Tourbillon|1800|V.16 + elétrico|2026-2026|4100000|m|1a8a816211aa|2|hyper|Bugatti
Bugatti Chiron Super Sport|1578|W.16 (4)T|2022-2023|4460000|m|198a7171118a|2|hyper|Bugatti
Koenigsegg Regera|1500|V.8 (2)T + elétrico|2016-2022|5000000|m|1a7a7162119a|2|hyper|Koenigsegg
Aston Martin Valkyrie|1139|V.12 + elétrico|2021-2024|3300000|m|182a6131118a|2|hyper|Aston Martin
Acura TLX A-Spec|272|2.0 T|2021-2025|45000|n|167697867377|8|sedan|Acura
Acura ADX A-Spec|200|1.5 T|2023-2026|36000|n|467497868687|9|suv|Acura
Acura MDX A-Spec|290|V.6 T|2022-2026|51000|n|468596858687|8|suv|Acura
Acura Integra A-Spec|200|1.5 T|2023-2026|34000|n|174896876387|9|hatch|Acura
Alfa Romeo 8C Spider|450|V.8|2008-2010|420000|m|14594143214a|3|spider|Alfa Romeo
Alfa Romeo 159|260|V.6|2005-2011|9000|m|135642466316|7|sedan|Alfa Romeo
Alfa Romeo 4C Spider 33 Stradale Tributo|237|1.7 T|2015-2020|75000|m|135873472178|5|spider|Alfa Romeo
Alfa Romeo 8C Competizione|450|V.8|2007-2010|380000|m|14686143424a|3|coupe|Alfa Romeo
Alfa Romeo Junior|260|Elétrico|2024-2026|40000|n|3183954a8697|5|suv|Alfa Romeo
Alfa Romeo 159 Sportwagon|260|V.6|2006-2011|10000|m|235642469527|7|wagon|Alfa Romeo
Alfa Romeo 33 Stradale|620|V.6 (2)T|2024-2026|2200000|n|136a7142218a|2|hyper|Alfa Romeo
Alfa Romeo Giulietta|237|1.7 T|2014-2020|16000|m|234674476357|7|hatch|Alfa Romeo
Alfa Romeo Tonale Speciale|285|1.3 T + elétrico|2023-2026|44000|n|337793488689|7|suv|Alfa Romeo
Alfa Romeo Stelvio Competizione|280|2.0 T|2022-2026|56000|n|438593457588|5|suvc|Alfa Romeo
Alfa Romeo Giulia Competizione|280|2.0 T|2022-2026|54000|n|138693467388|5|sedan|Alfa Romeo
Alfa Romeo Giulia GTAm|540|V.6 (2)T|2021-2022|240000|m|144a91437399|4|sedan|Alfa Romeo
Alfa Romeo Stelvio Quadrifoglio 100th Anniversary|520|V.6 (2)T|2023-2024|95000|n|327992437589|5|suvc|Alfa Romeo
Alfa Romeo Giulia Quadrifoglio 100th Anniversary|520|V.6 (2)T|2023-2024|90000|n|147a92437389|5|sedan|Alfa Romeo
Alpine A110 S|300|1.8 T|2018-2025|75000|n|174973662189|8|super|Alpine
Alpine A390 GTS|470|Elétrico|2025-2026|80000|n|2578946a7599|7|suvc|Alpine
Alpine A110 R Ultime|345|1.8 T|2025-2025|290000|m|18597265218a|5|super|Alpine
Alpine A110 R|300|1.8 T|2022-2025|115000|n|174973662189|7|super|Alpine
Alpine A110 GT|300|1.8 T|2022-2025|78000|n|174973662189|8|super|Alpine
Alpine A290 GTS|220|Elétrico|2025-2026|44000|n|1557956a6399|8|hatch|Alpine
Apollo Intensa Emozione|791|V.12|2019-2022|3200000|m|1a6a7131218a|2|hyper|Apollo
Ariel Atom 4R|400|2.0 T|2023-2026|100000|n|171a14651128|2|track|Ariel
Aston Martin Valen|850|V.12 (2)T|2026-2026|2000000|n|147a913132aa|2|coupe|Aston Martin
Aston Martin DBX S|727|V.8 (2)T|2026-2026|266000|n|43989131979a|5|suv|Aston Martin
Aston Martin Valhalla Spider|1065|V.8 (2)T + elétrico|2026-2026|1150000|n|146a7133218a|2|spider|Aston Martin
Aston Martin V8 Vantage S|680|V.8 (2)T|2025-2026|200000|n|147a91413299|4|coupe|Aston Martin
Aston Martin DB12 S|700|V.8 (2)T|2026-2026|275000|n|147a914132aa|4|coupe|Aston Martin
Aston Martin Vanquish Volante|835|V.12 (2)T|2025-2026|502000|n|147a813142aa|3|conv|Aston Martin
Aston Martin DBX GT|727|V.8 (2)T|2025-2026|275000|n|4398913197aa|5|suv|Aston Martin
Aston Martin One-77|760|V.12|2010-2012|2300000|m|1a6a7131326a|2|coupe|Aston Martin
Aston Martin V8 Vantage Volante|665|V.8 (2)T|2025-2026|206000|n|147a81414299|4|conv|Aston Martin
Aston Martin Vanquish|835|V.12 (2)T|2025-2026|464000|n|147a913132aa|4|coupe|Aston Martin
Aston Martin Valhalla|1065|V.8 (2)T + elétrico|2025-2026|1050000|n|146a7133218a|2|hyper|Aston Martin
Aston Martin DB9 GT|547|V.12|2015-2016|115000|m|147972424259|5|coupe|Aston Martin
Aston Martin Rapide AMR|603|V.12|2018-2020|210000|m|15a881417479|4|fast|Aston Martin
Aston Martin Lagonda|547|V.12|2015-2016|900000|m|1a967142736a|3|sedan|Aston Martin
Aston Martin V8 Vantage|665|V.8 (2)T|2024-2026|195000|n|147a92413299|4|coupe|Aston Martin
Aston Martin Valour|715|V.12 (2)T|2024-2026|2000000|m|1a7a913132aa|2|coupe|Aston Martin
Aston Martin DBX 707 AMR24|707|V.8 (2)T|2024-2025|262000|n|43989131979a|5|suv|Aston Martin
Aston Martin DBX 707|707|V.8 (2)T|2022-2026|257000|n|43989131979a|5|suv|Aston Martin
Aston Martin DB12 Volante|680|V.8 (2)T|2023-2026|275000|n|147a814142aa|4|conv|Aston Martin
Aston Martin DB12|680|V.8 (2)T|2023-2026|255000|n|147a9141329a|4|coupe|Aston Martin
Aston Martin DBS 770 Ultimate|770|V.12 (2)T|2023-2023|430000|m|157a9131329a|4|coupe|Aston Martin
Aston Martin Valkyrie Spider|1139|V.12 + elétrico|2022-2024|3700000|m|1a6a7131218a|1|spider|Aston Martin
Aston Martin DBS GT Zagato|760|V.12 (2)T|2019-2020|1300000|m|1a7a8131328a|2|coupe|Aston Martin
Aston Martin V12 Vantage|700|V.12 (2)T|2022-2022|300000|m|157a9141329a|4|coupe|Aston Martin
Aston Martin V12 Speedster|700|V.12 (2)T|2021-2022|950000|m|1a6a7141218a|3|spider|Aston Martin
Audi SQ9|591|V.8 (2)T|2026-2026|125000|n|43969261a798|5|suvg|Audi
Audi S4 TFSi|333|V.6 T|2009-2012|14000|m|154852656339|8|sedan|Audi
Audi Q9|323|V.6 Td + elétrico|2026-2026|92000|n|43939268a698|6|suvg|Audi
Audi A2 e-Tron|326|Elétrico|2026-2026|38000|n|2266856a4297|6|mini|Audi
Audi A6 Allroad|367|2.0 T + elétrico|2026-2026|72000|n|448593689598|6|wagon|Audi
Audi R8 5.2|525|V.10|2009-2015|85000|m|145a52622159|6|super|Audi
Audi Q7 60 TFSi e|490|V.6 T + elétrico|2020-2025|82000|n|44859266a788|6|suvg|Audi
Audi Nuvolari|1001|V.8 (2)T + elétrico|2026-2026|1300000|n|146a7153218a|2|hyper|Audi
Audi SQ7|591|V.8 (2)T|2020-2026|94000|n|43869261a788|6|suvg|Audi
Audi TT 3.2|250|V.6|2006-2010|12000|m|145662664227|8|coupe|Audi
Audi RS2 Avant|315|2.2 T|1994-1995|85000|m|196842569529|6|wagon|Audi
Audi RS6 V10|580|V.10|2008-2010|40000|m|155a62617339|7|sedan|Audi
Audi A3 3.2|250|V.6|2005-2009|9000|m|243642566317|9|hatch|Audi
Audi A8L W12|500|W.12|2011-2017|26000|m|14a872627347|7|sedan|Audi
Audi E7X|671|Elétrico|2026-2026|42000|n|3286956a8797|6|suv|Audi
Audi Q4 e-Tron Sportback|295|Elétrico|2022-2026|55000|n|3283956a7598|5|suvc|Audi
Audi RS5 Avant|639|V.6 (2)T + elétrico|2026-2026|105000|n|148a92659599|6|wagon|Audi
Audi Q4 e-Tron|295|Elétrico|2022-2026|50000|n|3283956a8698|6|suv|Audi
Audi Q3 45 TFSI e Sportback|268|1.4 T + elétrico|2026-2026|48000|n|448394687588|6|suvc|Audi
Audi A5 Avant e-Hybrid|299|2.0 T + elétrico|2025-2026|62000|n|248593699588|6|wagon|Audi
Audi E5 Sportback|776|Elétrico|2025-2026|40000|n|1297956a7497|5|fast|Audi
Audi RS5 Sedan|639|V.6 (2)T + elétrico|2026-2026|102000|n|138a92657399|6|sedan|Audi
Audi A5 Sportback e-Hybrid|299|2.0 T + elétrico|2025-2026|60000|n|149593697488|6|fast|Audi
Audi A6 Sportback|362|V.6 T + elétrico|2025-2026|66000|n|149693667488|6|fast|Audi
Audi A6 Avant|362|V.6 T + elétrico|2025-2026|68000|n|248793669588|6|wagon|Audi
Audi Q3 45 TFSI e|268|1.4 T + elétrico|2026-2026|46000|n|448394688688|7|suv|Audi
Audi Q7 V12 TDi|500|V.12 Td|2008-2012|42000|m|44647262a747|7|suvg|Audi
Audi Q6 e-Tron Sportback|388|Elétrico|2025-2026|67000|n|3284946a7598|5|suvc|Audi
Audi SQ5|362|V.6 T + elétrico|2025-2026|65000|n|448593658688|7|suv|Audi
Audi Q5 55 TFSi e Sportback|367|2.0 T + elétrico|2021-2024|66000|n|448493677588|6|suvc|Audi
Audi SQ6 e-Tron Sportback|517|Elétrico|2025-2026|76000|n|3285946a7598|5|suvc|Audi
Audi S5 Avant|367|V.6 T + elétrico|2025-2026|67000|n|147992669589|7|wagon|Audi
Audi SQ5 Sportback|362|V.6 T + elétrico|2025-2026|68000|n|448593657588|6|suvc|Audi
Audi Q5 55 TFSi e|367|2.0 T + elétrico|2021-2024|62000|n|448493678688|7|suv|Audi
Audi RS3 Performance Sedan|407|2.5 T|2022-2026|66000|n|157992657389|7|sedan|Audi
Audi S6 e-Tron Avant|543|Elétrico|2025-2026|80000|n|1279936a9599|5|wagon|Audi
Audi RS3 Performance Sportback|407|2.5 T|2022-2026|65000|n|155a92656389|7|hatch|Audi
Audi A6 e-Tron Avant|362|Elétrico|2025-2026|68000|n|2285946a9598|5|wagon|Audi
Audi A6 e-Tron Sportback|362|Elétrico|2025-2026|66000|n|1295946a7498|5|fast|Audi
Audi A3 40 TFSi|201|2.0 T|2022-2026|41000|n|147594677387|6|sedan|Audi
Audi S6 e-Tron Sportback|543|Elétrico|2025-2026|79000|n|1289936a7499|5|fast|Audi
Audi S5 Sportback|367|V.6 T + elétrico|2025-2026|64000|n|148892667489|7|fast|Audi
Audi RSQ8|640|V.8 (2)T + elétrico|2020-2026|138000|n|439692617588|5|suvc|Audi
Audi S e-Tron|679|Elétrico|2025-2026|128000|n|11a7946a74a8|4|fast|Audi
Audi Q8 60 TFSi e|490|V.6 T + elétrico|2020-2025|85000|n|449592667588|6|suvc|Audi
Audi RS e-Tron GT Performance|925|Elétrico|2025-2026|170000|n|119a936874a9|4|fast|Audi
Audi S3 Sportback|333|2.0 T|2022-2026|53000|n|155993656389|8|hatch|Audi
Audi Q6 50 TFSi|299|V.6 T|2025-2026|58000|n|448593658688|7|suv|Audi
Audi A3 45 TFSi e Sportback|245|1.4 T + elétrico|2021-2026|45000|n|246594696378|7|hatch|Audi
Audi Q6 e-Tron|388|Elétrico|2024-2026|65000|n|3284946a8698|6|suv|Audi
Audi S3 Sedan|333|2.0 T|2022-2026|52000|n|157893657389|7|sedan|Audi
Audi SQ6 e-Tron|517|Elétrico|2024-2026|73000|n|3285946a8798|6|suv|Audi
Audi SQ8|507|V.8 (2)T|2020-2026|100000|n|438692617588|6|suvc|Audi
Audi A8L 60 TFSi e|462|V.6 T + elétrico|2020-2025|112000|n|13a692668388|5|sedan|Audi
Audi RS6 GT|630|V.8 (2)T + elétrico|2024-2024|210000|m|158a91629599|5|wagon|Audi
Audi RS7 Performance Sportback|630|V.8 (2)T + elétrico|2022-2026|133000|n|139a92627499|5|fast|Audi
Audi Q5 e-Tron|302|Elétrico|2026-2026|50000|n|3283956a8698|6|suv|Audi
Audi RS4 Competition Plus Avant|450|V.6 (2)T|2022-2024|98000|m|147992649589|6|wagon|Audi
Audi A4 45 TFSi Sedan|261|2.0 T|2020-2025|46000|n|147694667378|6|sedan|Audi
Audi RS5 Competition Plus Coupe|450|V.6 (2)T|2022-2024|88000|m|155a92644289|6|coupe|Audi
Audi A4 Allroad|261|2.0 T|2020-2025|48000|n|448694669578|6|wagon|Audi
Audi A4 45 TFSi Avant|261|2.0 T|2020-2025|49000|n|248694669578|6|wagon|Audi
Audi A1 40 TFSi Sportback|190|2.0 T|2019-2025|32000|n|245684674277|7|mini|Audi
Audi TT-RS|407|2.5 T|2017-2023|68000|m|155a82654269|7|coupe|Audi
Audi RSQ3|407|2.5 T|2020-2024|66000|n|448693648788|7|suv|Audi
Audi RSQ3 Sportback|407|2.5 T|2020-2024|68000|n|448693647588|6|suvc|Audi
Audi S4 Sedan|349|V.6 T|2020-2025|54000|n|157992657389|7|sedan|Audi
Audi S7|450|V.6 (2)T|2020-2025|86000|n|148992647489|6|fast|Audi
Audi S8|563|V.8 (2)T + elétrico|2020-2026|130000|n|137a92637389|5|sedan|Audi
Audi R8 Quattro|620|V.10|2016-2023|160000|m|156a72612179|5|super|Audi
Audi S4 Avant|349|V.6 T|2020-2025|56000|n|147892659589|7|wagon|Audi
Audi SQ8 e-Tron Sportback|503|Elétrico|2023-2025|93000|n|3195946a75a8|5|suvc|Audi
Audi R8 GT|620|V.10|2022-2023|250000|m|156a7161218a|5|super|Audi
Audi Q8 e-Tron|408|Elétrico|2023-2025|75000|n|3284946a8798|6|suv|Audi
Audi Q8 e-Tron Sportback|408|Elétrico|2023-2025|78000|n|3284946a7598|5|suvc|Audi
Audi A7 55 TFSi e|367|2.0 T + elétrico|2020-2025|82000|n|149593687488|6|fast|Audi
Audi SQ2|296|2.0 T|2019-2023|42000|n|447594658677|7|suv|Audi
Audi SQ8 e-Tron|503|Elétrico|2023-2025|90000|n|3295946a8798|5|suv|Audi
BAC Mono R|345|2.5|2016-2022|330000|m|171a1155112a|2|track|BAC
Bentley Continental GT S|680|V.8 (2)T + elétrico|2025-2026|290000|n|14aa915432aa|4|coupe|Bentley
Bentley Batur by Mulliner Convertible|750|W.12 (2)T|2023-2024|2400000|m|1aaa8141429a|2|conv|Bentley
Bentley Continental GTC S|680|V.8 (2)T + elétrico|2025-2026|315000|n|14a9815442aa|4|conv|Bentley
Bentley Torcal|888|Elétrico|2026-2026|230000|n|31a7915897aa|4|suv|Bentley
Bentley Continental GT Speed|782|V.8 (2)T + elétrico|2025-2026|305000|n|14aa914432aa|4|coupe|Bentley
Bentley Continental GT SuperSports|666|V.8 (2)T|2026-2026|420000|n|14aa915132aa|4|coupe|Bentley
Bentley Flying Spur Speed|782|V.8 (2)T + elétrico|2025-2026|290000|n|13a8914473aa|4|sedan|Bentley
Bentley Continental GTC Speed|782|V.8 (2)T + elétrico|2025-2026|335000|n|14aa814442aa|4|conv|Bentley
Bentley Bentayga Speed|650|V.8 (2)T|2026-2026|280000|n|43a8915197aa|5|suv|Bentley
Bentley Flying Spur S|542|V.8 (2)T|2021-2026|245000|n|13a89152739a|4|sedan|Bentley
Bentley Mulsanne 6.75 Edition by Mulliner|530|V.8 (2)T|2020-2020|260000|m|15a88152837a|4|sedan|Bentley
Bentley Batur by Mulliner|750|W.12 (2)T|2022-2023|2200000|m|1aaa9141329a|2|coupe|Bentley
Bentley Bentayga by Mulliner|542|V.8 (2)T|2022-2026|260000|n|43a69151979a|5|suv|Bentley
Bentley Bentayga Hybrid Odyssean Edition|443|V.6 T + elétrico|2022-2026|235000|n|43a49156979a|5|suv|Bentley
Bentley Flying Spur Hybrid Odyssean Edition|443|V.6 T + elétrico|2022-2026|240000|n|13a69156739a|4|sedan|Bentley
Bentley Continental GT by Mulliner|650|W.12 (2)T|2021-2024|320000|n|14aa9151329a|4|coupe|Bentley
Bentley Bentayga S|542|V.8 (2)T|2021-2026|230000|n|43a69151979a|5|suv|Bentley
Bentley Flying Spur by Mulliner|626|W.12 (2)T|2020-2024|310000|n|13a99151739a|4|sedan|Bentley
Bentley Continental GTC by Mulliner|650|W.12 (2)T|2021-2024|350000|n|14aa8151429a|4|conv|Bentley
Bentley Bacalar by Mulliner|650|W.12 (2)T|2020-2021|1800000|m|1aaa7151218a|2|spider|Bentley
BMW M440i Coupe|382|IN.6 T + elétrico|2021-2026|67000|n|165a92664289|7|coupe|BMW
BMW X3 M50|398|IN.6 T + elétrico|2025-2026|66000|n|458693658698|7|suv|BMW
BMW M4 GTS|500|IN.6 (2)T|2016-2016|155000|m|166a72644259|5|coupe|BMW
BMW iX3 M60|612|Elétrico|2026-2026|92000|n|3196946a97a8|6|suv|BMW
BMW M350|453|IN.6 T + elétrico|2025-2026|64000|n|167a92657399|7|sedan|BMW
BMW iX4 M60|612|Elétrico|2026-2026|95000|n|3196946a75a8|5|suvc|BMW
BMW 320|211|2.0 T|2019-2026|46000|n|157594677388|7|sedan|BMW
BMW iX4 50|469|Elétrico|2026-2026|64000|n|3385946a75a8|5|suvc|BMW
BMW 340i|326|IN.6 T|2016-2018|24000|m|157674667367|7|sedan|BMW
BMW 228i|228|2.0 T|2014-2016|24000|m|156674674247|7|coupe|BMW
BMW 128i|228|2.0 T|2012-2013|15000|m|156674674237|8|coupe|BMW
BMW iX5 60|578|Elétrico|2026-2026|82000|n|3385946a87a8|6|suv|BMW
BMW 330e Sedan|292|2.0 T + elétrico|2021-2026|50000|n|158593697388|7|sedan|BMW
BMW X5 M60e|612|V.8 (2)T + elétrico|2026-2026|94000|n|4496926297a8|7|suv|BMW
BMW M760e|612|IN.6 + elétrico|2026-2026|125000|n|14a7926683a8|5|sedan|BMW
BMW 850CSi|381|V.12|1992-1996|110000|m|195842544229|6|coupe|BMW
BMW 1M|335|IN.6 (2)T|2011-2011|85000|m|195772654259|6|coupe|BMW
BMW Z8|400|V.8|2000-2003|260000|m|19883153423a|5|conv|BMW
BMW M140i|340|IN.6 T|2016-2019|27000|m|164983656369|9|hatch|BMW
BMW i3 50|469|Elétrico|2026-2026|56000|n|1386956a73a8|6|sedan|BMW
BMW iX3 50|469|Elétrico|2026-2026|61000|n|3385946a87a8|6|suv|BMW
BMW M2 CS|530|IN.6|2026-2026|99000|n|164a926342a9|7|coupe|BMW
BMW 330e Touring|292|2.0 T + elétrico|2021-2026|54000|n|258593699588|7|wagon|BMW
BMW iX M70|659|Elétrico|2022-2025|112000|n|3196946a97a8|6|suv|BMW
BMW M6 Gran Coupe|560|V.8 (2)T|2013-2019|40000|m|157a72627449|8|fast|BMW
BMW 550e Touring|490|IN.6 T + elétrico|2025-2026|80000|n|258692679598|6|wagon|BMW
BMW M6 Coupe|560|V.8 (2)T|2012-2018|42000|m|165a72624249|7|coupe|BMW
BMW M760Li|585|V.12 (2)T|2017-2022|58000|m|15a982617368|7|sedan|BMW
BMW X5 xDrive50e|490|IN.6 T + elétrico|2024-2026|75000|n|458593668798|7|suv|BMW
BMW M240i|382|IN.6 T|2022-2026|53000|n|165a92654299|7|coupe|BMW
BMW X7 xDrive40i|375|IN.6 (2)T + elétrico|2023-2026|87000|n|45869265a698|7|suvg|BMW
BMW M5|727|V.8 (2)T + elétrico|2025-2026|122000|n|148a925473a9|5|sedan|BMW
BMW 550e|490|IN.6 T + elétrico|2025-2026|75000|n|158693677398|6|sedan|BMW
BMW 430i Coupe|255|2.0 T|2021-2026|53000|n|156793664288|7|coupe|BMW
BMW M440i Convertible|382|IN.6 T + elétrico|2021-2026|72000|n|157a82664299|7|conv|BMW
BMW iX xDrive50i|544|Elétrico|2022-2025|87000|n|3395946a8798|6|suv|BMW
BMW 430i Gran Coupe|255|2.0 T|2022-2026|51000|n|159593667498|7|fast|BMW
BMW M3 CS Touring|550|IN.6 (2)T|2025-2026|125000|n|157a926395a9|5|wagon|BMW
BMW M4 Competition Coupe|530|IN.6 (2)T|2021-2026|88000|n|165a92634299|7|coupe|BMW
BMW X3 xDrive30e|300|2.0 T + elétrico|2025-2026|56000|n|458493688698|7|suv|BMW
BMW M340i Touring|382|IN.6 T + elétrico|2020-2026|62000|n|157992669589|7|wagon|BMW
BMW M340i Sedan|382|IN.6 T + elétrico|2020-2026|61000|n|167992667389|7|sedan|BMW
BMW X6 M Competition|625|V.8 (2)T|2020-2026|135000|n|449892617598|5|suvc|BMW
BMW M235i Gran Coupe|306|2.0 T|2025-2026|50000|n|157893667499|7|fast|BMW
BMW XM|748|V.8 (2)T + elétrico|2023-2026|160000|n|4496925397a9|5|suv|BMW
BMW M2|480|IN.6 (2)T|2023-2026|68000|n|165a92644299|7|coupe|BMW
BMW i5 M60 Touring|590|Elétrico|2024-2026|88000|n|2396946a95a8|5|wagon|BMW
BMW M135i|306|2.0 T|2025-2026|54000|n|165993666399|8|hatch|BMW
BMW M3 Competition|530|IN.6 (2)T|2021-2026|85000|n|167a92637399|7|sedan|BMW
BMW M4 CS|550|IN.6 (2)T|2024-2025|124000|n|164a926342a9|5|coupe|BMW
BMW M440i Gran Coupe|382|IN.6 T + elétrico|2022-2026|64000|n|158892667499|7|fast|BMW
BMW i4|335|Elétrico|2022-2026|58000|n|1395956a74a8|6|fast|BMW
BMW Z4 M40i|382|IN.6 T|2020-2026|67000|n|158883654288|6|conv|BMW
BMW i5 Touring|335|Elétrico|2024-2026|72000|n|2385946a95a8|5|wagon|BMW
BMW X6 xDrive40i|375|IN.6 T + elétrico|2020-2026|77000|n|458592657598|6|suvc|BMW
BMW iX2|313|Elétrico|2024-2026|53000|n|3384956a75a8|6|suvc|BMW
BMW X2 M35i|306|2.0 T|2024-2026|52000|n|458593657598|7|suvc|BMW
BMW X4 xDrive30i|255|2.0 T|2019-2025|55000|n|458493667588|7|suvc|BMW
BMW 840i Gran Coupe|335|IN.6 T|2020-2025|94000|n|149692657498|6|fast|BMW
BMW 840i Cabriolet|335|IN.6 T|2020-2025|98000|n|158782654298|6|conv|BMW
BMW 640i Gran Turismo|329|IN.6 T|2018-2023|52000|m|159683657478|7|fast|BMW
BMW 840i Coupe|335|IN.6 T|2020-2025|89000|n|156792654298|6|coupe|BMW
BMW M550i|523|V.8 (2)T|2020-2023|82000|n|167a92627399|7|sedan|BMW
BMW M850i Coupe|523|V.8 (2)T|2019-2025|102000|n|165a92624299|7|coupe|BMW
BMW M850i Cabriolet|523|V.8 (2)T|2019-2025|112000|n|157a82624299|6|conv|BMW
BMW 760i|536|V.8 (2)T + elétrico|2023-2026|122000|n|14a8926383a8|5|sedan|BMW
BMW M850i Gran Coupe|523|V.8 (2)T|2020-2025|104000|n|148a92627499|7|fast|BMW
BMW X1 M35i|306|2.0 T|2023-2026|51000|n|458593658698|7|suv|BMW
BMW i5 M60|590|Elétrico|2024-2026|86000|n|1397946a73a8|5|sedan|BMW
BMW X5 M Competition|625|V.8 (2)T|2020-2026|131000|n|449792619798|5|suv|BMW
BMW i5|335|Elétrico|2024-2026|67000|n|1385946a73a8|5|sedan|BMW
BMW i7 M70|660|Elétrico|2024-2026|169000|n|11a7936a83a9|4|sedan|BMW
BMW M8 Competition Gran Coupé|617|V.8 (2)T|2020-2025|140000|n|149a92617499|5|fast|BMW
BMW 3.0 CSL|560|IN.6 (2)T|2022-2023|850000|m|1a49916342aa|4|coupe|BMW
BMW X6 M60i|530|V.8 (2)T + elétrico|2023-2026|95000|n|4487926275a8|6|suvc|BMW
BMW M8 Competition Cabriolet|617|V.8 (2)T|2020-2025|148000|n|158a82614299|5|conv|BMW
BMW M3 CS|550|IN.6 (2)T|2023-2024|122000|n|144a92637399|5|sedan|BMW
BMW X7 M60i|530|V.8 (2)T + elétrico|2023-2026|110000|n|44869262a7a8|7|suvg|BMW
BMW X4 M Competition|510|IN.6 (2)T|2020-2025|79000|n|458792637598|6|suvc|BMW
BMW X4 M40i|382|IN.6 T|2019-2025|66000|n|458593647588|6|suvc|BMW
BMW X1 xDrive30e|326|1.5 T + elétrico|2023-2026|48000|n|458494688698|7|suv|BMW
BMW X3 M Competition|510|IN.6 (2)T|2020-2024|78000|n|458792638798|7|suv|BMW
BMW i8 Roadster|369|1.5 T + elétrico|2018-2020|82000|m|156873682179|6|spider|BMW
BMW M8 Competition|617|V.8 (2)T|2020-2025|135000|n|165a92613299|5|coupe|BMW
BMW iX1|313|Elétrico|2023-2026|50000|n|3384956a86a8|6|suv|BMW
BMW M5 CS|635|V.8 (2)T|2022-2022|150000|m|164a92617399|5|sedan|BMW
BMW i3s|184|Elétrico|2018-2021|20000|m|2354656a4267|7|mini|BMW
BMW 230e Active Tourer|326|1.5 T + elétrico|2022-2026|48000|n|259494688598|7|van|BMW
BMW i8 Coupe|369|1.5 T + elétrico|2014-2020|72000|m|156873682178|6|super|BMW
Bugatti Chiron Pur Sport|1479|W.16 (4)T|2021-2023|3965000|m|1a6a7151218a|2|hyper|Bugatti
Bugatti Veyron Gran Sport Vitesse|1200|W.16 (4)T|2012-2015|2400000|m|1a6a5151216a|2|spider|Bugatti
Bugatti Divo|1479|W.16 (4)T|2019-2021|8500000|m|1a6a7151218a|2|hyper|Bugatti
Bugatti Veyron Super Sport|1200|W.16 (4)T|2010-2011|3000000|m|1a5a5151216a|2|hyper|Bugatti
Bugatti Mistral|1578|W.16 (4)T|2023-2024|5500000|m|1a6a7151218a|2|spider|Bugatti
Bugatti Chiron Super Sport 300+|1578|W.16 (4)T|2021-2022|5200000|m|1a6a7151218a|2|hyper|Bugatti
Bugatti Chiron Profilèe|1479|W.16 (4)T|2023-2023|10700000|m|1a6a7151218a|2|hyper|Bugatti
Bugatti Centodieci|1578|W.16 (4)T|2022-2022|9500000|m|1a6a7151218a|2|hyper|Bugatti
Buick Electra L7|502|1.5 T + elétrico|2025-2026|42000|n|128697787395|6|sedan|Buick
Buick Electra E5|283|Elétrico|2023-2026|28000|n|3273977a6694|7|suv|Buick
Buick Enclave Avenir|328|2.5 T|2025-2026|60000|n|44859575a685|7|suvg|Buick
Buick LaCrosse Avenir|237|2.0 T|2019-2024|30000|n|147596777375|7|sedan|Buick
Buick Electra E4|241|Elétrico|2023-2026|28000|n|3273977a7594|6|suvc|Buick
Buick GL8 Century Avenir|237|2.0 T + elétrico|2022-2026|64000|n|24a49577a685|6|van|Buick
BYD Great Han EV|784|Elétrico|2026-2026|42000|n|3287997a87a4|6|suv|BYD
BYD Fang Cheng Bao Tai 9|536|1.5 T + elétrico|2026-2026|45000|n|64859877a796|7|suvg|BYD
BYD Shark|436|1.5 T + elétrico|2024-2026|42000|n|756498767a94|7|pickup|BYD
BYD Denza Z|1604|Elétrico|2026-2026|280000|n|126a7778218a|4|super|BYD
BYD Denza Z Spider|1604|Elétrico|2026-2026|300000|n|126a7778218a|4|spider|BYD
BYD Fang Cheng Bao Formula S Wagon|657|Elétrico|2026-2026|42000|n|4287997a95a6|6|wagon|BYD
BYD Song Ultra EV|367|Elétrico|2026-2026|24000|n|3274797a6693|7|suv|BYD
BYD Fang Cheng Bao Formula S Sedan|657|Elétrico|2026-2026|40000|n|3287997a73a6|6|sedan|BYD
BYD Great Tang EV|784|Elétrico|2026-2026|40000|n|3286997aa7a4|6|suvg|BYD
BYD Sealion 06 DM-i|367|1.5 T + elétrico|2025-2026|20000|n|447478776683|8|suv|BYD
BYD Sealion 06 EV|326|Elétrico|2025-2026|20000|n|3274797a6693|7|suv|BYD
BYD Seal 07 DM-i|324|1.5 T + elétrico|2025-2026|21000|n|147578787383|7|sedan|BYD
BYD Dolphin G DM-i|212|1.5 + elétrico|2026-2026|16000|n|2455687a4283|8|mini|BYD
BYD Seal 05 DM-i|218|1.5 T + elétrico|2025-2026|12000|n|1474787a6383|8|sedan|BYD
BYD Yangwang U7 EV|1341|Elétrico|2025-2026|95000|n|119a987883a8|5|sedan|BYD
BYD Song Pro DM-i|218|1.5 T + elétrico|2024-2026|17000|n|447378796683|8|suv|BYD
BYD Fang Cheng Bao Tai 7|428|1.5 T + elétrico|2025-2026|28000|n|647598776795|8|suv|BYD
BYD Denza N8L|751|2.0 T + elétrico|2025-2026|46000|n|44869866a798|7|suvg|BYD
BYD Fang Cheng Bao Tai 3|442|Elétrico|2025-2026|20000|n|5274797a6795|7|suv|BYD
BYD Tang L DM-p|670|1.5 T + elétrico|2025-2026|36000|n|44859877a794|7|suvg|BYD
BYD Sealion 05 EV|218|Elétrico|2025-2026|18000|n|3273797a6693|7|suv|BYD
BYD Sealion 05 DM-i|218|1.5 T + elétrico|2025-2026|16000|n|447378796683|8|suv|BYD
BYD Denza D9 EV|456|Elétrico|2022-2026|47000|n|22a4997aa6a8|6|van|BYD
BYD Yangwang U8L|1200|2.0 T + elétrico|2025-2026|180000|n|5198977597a9|5|suvg|BYD
BYD Fang Cheng Bao Bao 5|686|1.5 T + elétrico|2023-2026|40000|n|956598767897|7|jeep|BYD
BYD Denza N9 PHEV|1119|2.0 T + elétrico|2025-2026|56000|n|44869766a798|7|suvg|BYD
BYD Denza N9 EV|952|Elétrico|2026-2026|62000|n|32869878a7a8|6|suvg|BYD
BYD Denza N7|530|Elétrico|2023-2026|42000|n|3285997a75a7|6|suvc|BYD
BYD Fang Cheng Bao Bao 8|738|2.0 T + elétrico|2024-2026|54000|n|956597657897|6|jeep|BYD
BYD Denza D9 PHEV|300|1.5 T + elétrico|2022-2026|46000|n|24a39878a698|7|van|BYD
BYD Denza Z9 GT PHEV|858|2.0 T + elétrico|2024-2026|48000|n|248a98679598|6|wagon|BYD
BYD Denza Z9 GT EV|951|Elétrico|2024-2026|50000|n|2288997895a8|5|wagon|BYD
BYD Denza Z9 PHEV|858|2.0 T + elétrico|2025-2026|50000|n|148897677398|6|sedan|BYD
BYD Denza Z9 EV|951|Elétrico|2025-2026|52000|n|1288997873a8|5|sedan|BYD
BYD Han L DM-p|670|1.5 T + elétrico|2025-2026|30000|n|147798787394|7|sedan|BYD
BYD Xia|260|1.5 T + elétrico|2025-2026|35000|n|24939878a693|7|van|BYD
BYD Han L|1100|Elétrico|2025-2026|33000|n|1289997873a4|6|sedan|BYD
BYD Tang L EV|1100|Elétrico|2025-2026|34000|n|32859978a7a4|7|suvg|BYD
BYD Seal U EV|218|Elétrico|2023-2026|42000|n|3283997a86a4|6|suv|BYD
BYD Seal 06 DM-i|218|1.5 T + elétrico|2024-2026|15000|n|1474787a6383|8|sedan|BYD
BYD Sealion 07 DM-p|469|1.5 T + elétrico|2025-2026|33000|n|448598777594|7|suvc|BYD
BYD Seal 06 DM-i Wagon|218|1.5 + elétrico|2025-2026|16000|n|2474787a9583|8|wagon|BYD
BYD Seal|531|Elétrico|2022-2026|38000|n|1286997a73a4|6|sedan|BYD
BYD Yangwang U8|1200|2.0 T + elétrico|2023-2026|155000|n|9365977578a9|4|jeep|BYD
BYD Dolphin Plus|204|Elétrico|2021-2026|28000|n|2254997a6393|7|hatch|BYD
BYD Qin L EV|218|Elétrico|2025-2026|17000|n|1274797a6393|7|sedan|BYD
BYD Yangwang U7|1360|2.0 T + elétrico|2025-2026|90000|n|149a97667398|6|sedan|BYD
BYD Tang EV|493|Elétrico|2021-2026|33000|n|3285997aa794|7|suvg|BYD
BYD Frigate 07|401|1.5 T + elétrico|2022-2026|28000|n|447498776793|8|suv|BYD
BYD Song L|539|Elétrico|2023-2026|28000|n|3275997a7593|6|suvc|BYD
BYD Song L DM-i|324|1.5 T + elétrico|2024-2026|20000|n|447478786683|8|suv|BYD
BYD Seal U DM-i|324|1.5 T + elétrico|2024-2026|42000|n|448498788694|7|suv|BYD
BYD Han EV|493|Elétrico|2020-2026|32000|n|1286997a7394|6|sedan|BYD
BYD Han DM-p|490|1.5 T + elétrico|2022-2026|34000|n|148698787394|7|sedan|BYD
BYD Yangwang U9|1300|Elétrico|2024-2026|236000|n|126a77782189|4|super|BYD
BYD Tang DM-p|490|1.5 T + elétrico|2022-2026|32000|n|448598779794|8|suv|BYD
BYD Seal 06 GT|422|Elétrico|2024-2026|22000|n|2256797a6393|7|hatch|BYD
BYD Qin L DM-i|218|1.5 T + elétrico|2024-2026|14000|n|1474787a6383|8|sedan|BYD
Cadillac CT6|237|2.0 T|2018-2020|34000|m|147585577367|6|sedan|Cadillac
Cadillac Escalade IQL|750|Elétrico|2025-2026|132000|n|3195955aa7a8|5|suvg|Cadillac
Cadillac Optiq|300|Elétrico|2025-2026|54000|n|3283965a8697|6|suv|Cadillac
Cadillac ATS V Coupe|455|V.6 (2)T|2016-2019|42000|m|146984544267|6|coupe|Cadillac
Cadillac Escalade V|682|V.8 SC|2023-2026|165000|n|43959251a798|5|suvg|Cadillac
Cadillac Escalade|420|V.8|2021-2026|90000|n|44859252a788|6|suvg|Cadillac
Cadillac Optiq V|519|Elétrico|2026-2026|68000|n|3285955a8797|5|suv|Cadillac
Cadillac XT5|227|2.0 T|2017-2025|45000|n|447495568677|7|suv|Cadillac
Cadillac Lyriq V|615|Elétrico|2026-2026|80000|n|3286955a8797|5|suv|Cadillac
Cadillac Vistiq|500|Elétrico|2026-2026|79000|n|3285955a8797|5|suv|Cadillac
Cadillac CT5 V|360|V.6 (2)T|2020-2026|58000|n|148794557387|6|sedan|Cadillac
Cadillac CT5 V Blackwing|668|V.8 SC|2022-2026|98000|n|137a92517399|6|sedan|Cadillac
Cadillac Escalade IQ|750|Elétrico|2025-2026|130000|n|3195955aa7a8|5|suvg|Cadillac
Cadillac XT4|235|2.0 T|2019-2025|40000|n|447495568677|7|suv|Cadillac
Cadillac XT6|310|V.6|2020-2025|50000|n|448594558677|7|suv|Cadillac
Cadillac CT4 V Blackwing|472|V.6 (2)T|2022-2026|64000|n|157a93547389|6|sedan|Cadillac
Cadillac CT4 V|325|2.7 T|2020-2026|49000|n|148695567377|6|sedan|Cadillac
Cadillac CT6 V|553|V.8 (2)T|2019-2020|80000|m|148882527377|6|sedan|Cadillac
Cadillac Lyriq|500|Elétrico|2023-2026|60000|n|3285955a8797|6|suv|Cadillac
Cadillac Celestiq|600|Elétrico|2024-2026|400000|n|11a5935a74a9|3|fast|Cadillac
Chevrolet Trailblazer High Country|207|2.8 Td|2021-2026|42000|n|767496678676|8|suv|Chevrolet
Chevrolet Corvette ZR1|1034|V.8 (2)T|2025-2026|178000|n|365a72512189|5|super|Chevrolet
Chevrolet Corvette C7 ZR1|755|V.8 SC|2019-2019|165000|m|386a82513279|5|coupe|Chevrolet
Chevrolet Omega Fittipaldi|292|V.6|2007-2011|9000|m|165644666314|9|sedan|Chevrolet
Chevrolet Camaro 1LE SS|426|V.8|2013-2015|34000|m|175a74634246|8|coupe|Chevrolet
Chevrolet S10 High Country|207|2.8 Td|2018-2026|42000|n|775396667a76|8|pickup|Chevrolet
Chevrolet Corvette ZR1X|1250|V.8 (2)T + elétrico|2026-2026|208000|n|365a72522189|5|super|Chevrolet
Chevrolet Corvette C6 ZR1|620|V.8 SC|2009-2013|75000|m|374a72613259|7|coupe|Chevrolet
Chevrolet Corvette Grand Sport X|721|V.8 + elétrico|2026-2026|98000|n|166a73522187|6|super|Chevrolet
Chevrolet Corvette C8 E-Ray Convertible|655|V.8 + elétrico|2024-2026|117000|n|166a73622187|6|spider|Chevrolet
Chevrolet Tahoe High Country|420|V.8|2021-2026|78000|n|46869362a786|7|suvg|Chevrolet
Chevrolet Equinox RS|175|1.5 T|2025-2026|36000|n|467396668686|8|suv|Chevrolet
Chevrolet Suburban High Country|420|V.8|2021-2026|81000|n|46869362a786|7|suvg|Chevrolet
Chevrolet Corvette C8 E-Ray|655|V.8 + elétrico|2024-2026|110000|n|166a73622187|6|super|Chevrolet
Chevrolet Traverse RS|315|2.5 T|2024-2026|57000|n|46859565a686|8|suvg|Chevrolet
Chevrolet Malibu Premier|262|2.0 T|2019-2025|36000|n|167696667376|7|sedan|Chevrolet
Chevrolet Silverado RST EV|664|Elétrico|2024-2026|90000|n|7575966a7997|6|pickup|Chevrolet
Chevrolet Silverado HD High Country|470|V.8 Td|2024-2026|78000|n|776493617a96|7|pickup|Chevrolet
Chevrolet Cruze Sport6 Premier|153|1.4 T|2017-2019|11000|m|264576676355|9|hatch|Chevrolet
Chevrolet Equinox EV|294|Elétrico|2024-2026|35000|n|3483976a8696|7|suv|Chevrolet
Chevrolet Cruze Premier|153|1.4 T|2016-2019|11000|m|166476676355|9|sedan|Chevrolet
Chevrolet Colorado ZR2|308|V.6|2023-2026|50000|n|a76495647a86|8|pickup|Chevrolet
Chevrolet Camaro ZL1 Convertible|650|V.8 SC|2017-2024|78000|n|167a83614278|7|conv|Chevrolet
Chevrolet Blazer SS EV|557|Elétrico|2025-2026|62000|n|3485966a8796|7|suv|Chevrolet
Chevrolet Camaro SS|455|V.8|2019-2024|47300|n|166994634276|7|coupe|Chevrolet
Chevrolet Bolt EUV|200|Elétrico|2022-2023|29000|n|3473976a6686|7|suv|Chevrolet
Chevrolet Blazer RS|308|V.6|2019-2025|47000|n|468595658676|8|suv|Chevrolet
Chevrolet Bolt EV|200|Elétrico|2017-2023|27000|n|2454876a6375|7|hatch|Chevrolet
Chrysler 300S|485|V.8|2023-2023|36000|m|137893427375|6|sedan|Chrysler
Chrysler Pacifica Pinnacle|287|V.6|2021-2026|54000|n|23949445a685|5|van|Chrysler
Citroën e-C5 Aircross|230|Elétrico|2025-2026|44000|n|3183975a8694|5|suv|Citroën
Citroën e-Berlingo|136|Elétrico|2022-2026|35000|n|2163975a9893|5|furg|Citroën
Citroën e-C4 X|136|Elétrico|2023-2026|36000|n|1183975a7394|5|sedan|Citroën
Citroën DS3 Racing|204|1.6 T|2010-2015|14000|m|234656576333|8|hatch|Citroën
Citroën DS4|207|1.6 T|2011-2017|11000|m|234656576333|8|hatch|Citroën
Citroën DS5|208|1.6 T|2012-2015|14000|m|234656576333|8|hatch|Citroën
Citroën C3 Aircross|136|Elétrico|2025-2026|30000|n|3172975a6694|6|suv|Citroën
Citroën e-C3|113|Elétrico|2024-2026|26000|n|2153875a4293|5|mini|Citroën
Citroën e-C4|136|Elétrico|2021-2026|38000|n|2163975a6384|6|hatch|Citroën
Citroën C4 Picasso|173|1.6 T|2013-2019|10000|m|237376568532|7|van|Citroën
Citroën C4 Lounge Origins|173|1.6 T|2016-2021|14000|n|136576576353|7|sedan|Citroën
Citroën Grand C4 Picasso|148|2.0 Td|2014-2018|12000|m|23737658a532|7|van|Citroën
Citroën C5 X|225|1.6 T + elétrico|2022-2026|48000|n|238496599584|6|wagon|Citroën
Cupra Leon|333|2.0 T|2021-2026|45000|n|265796656376|8|hatch|Cupra
Cupra Formentor VZ|333|2.0 T|2021-2026|49000|n|366795658678|8|suv|Cupra
Cupra Terramar|272|1.5 T + elétrico|2025-2026|50000|n|468395688686|8|suv|Cupra
Cupra Raval VZ|226|Elétrico|2026-2026|33000|n|2448866a4296|7|mini|Cupra
Cupra Born|326|Elétrico|2021-2026|42000|n|2465976a6386|7|hatch|Cupra
Cupra Leon Sportstourer VZ|333|2.0 T|2021-2026|47000|n|166895659578|8|wagon|Cupra
Cupra Tavascan VZ|340|Elétrico|2024-2026|56000|n|2477966a7598|7|suvc|Cupra
Cupra Ateca|300|2.0 T|2019-2026|44000|n|467596658676|8|suv|Cupra
Dodge SRT Challenger Hellcat Super Stock Redeye|807|V.8 SC|2020-2023|98000|n|174a92413289|7|coupe|Dodge
Dodge Durango Citadel|360|V.8|2020-2026|60000|n|468593538687|7|suv|Dodge
Dodge Charger Scat Pack 4-Door|550|IN.6 (2)T|2026-2026|67000|n|169694537487|7|fast|Dodge
Dodge SRT Durango Hellcat|710|V.8 SC|2021-2026|87000|n|367a92418789|8|suv|Dodge
Dodge Charger Coupe Scat Pack|550|IN.6 (2)T|2024-2026|62000|n|167994534287|7|coupe|Dodge
Dodge SRT Charger Hellcat Redeye|807|V.8 SC|2021-2023|84000|n|177a92417389|7|sedan|Dodge
Dodge SRT Challenger Demon|1039|V.8 SC|2023-2023|190000|m|174a92413288|5|coupe|Dodge
Dodge Charger Scat Pack Widebody|485|V.8|2018-2023|46000|n|167883527367|7|sedan|Dodge
Dodge SRT Viper TA|640|V.10|2013-2017|130000|m|174a72513259|5|coupe|Dodge
Dodge Challenger R/T Sport Package|485|V.8|2019-2023|42000|n|164993524277|7|coupe|Dodge
DS 7 E-Tense Performance|360|1.6 T + elétrico|2022-2026|62000|n|428494578686|6|suv|DS Automobiles
DS 9 E-Tense Performance|360|1.6 T + elétrico|2021-2025|72000|n|128594587386|5|sedan|DS Automobiles
DS 3 E-Tense Performance|156|Elétrico|2023-2026|46000|n|3182965a8696|5|suv|DS Automobiles
DS n°8|350|Elétrico|2025-2026|66000|n|3184955a7596|4|suvc|DS Automobiles
DS n°4 E-Tense Performance|225|1.6 T + elétrico|2022-2026|46000|n|226595596386|6|hatch|DS Automobiles
DS n°7|350|Elétrico|2026-2026|58000|n|3184965a8696|5|suv|DS Automobiles
Ferrari Amalfi Spider|640|V.8 (2)T|2026-2026|300000|m|1a7a816142aa|6|conv|Ferrari
Ferrari 12Cilindri Manuale|830|V.12|2026-2026|900000|m|1a7a915132aa|5|coupe|Ferrari
Ferrari Enzo|660|V.12|2002-2004|9000000|m|1a5a4151214a|2|hyper|Ferrari
Ferrari 512 TR|428|V.12|1992-1994|260000|m|1a592153213a|7|super|Ferrari
Ferrari 612 Scaglietti|540|V.12|2004-2011|170000|m|1a696252424a|7|coupe|Ferrari
Ferrari 849 Testarossa Spider|1050|V.8 (2)T + elétrico|2026-2026|590000|n|196a7153218a|6|spider|Ferrari
Ferrari Luce|1050|Elétrico|2026-2026|640000|n|15a8916874aa|5|fast|Ferrari
Ferrari 849 Testarossa|1050|V.8 (2)T + elétrico|2026-2026|540000|n|196a7153218a|6|super|Ferrari
Ferrari 296 Challenge Stradale|670|V.6 (2)T|2026-2026|470000|m|1a4a7162218a|6|super|Ferrari
Ferrari Amalfi|640|V.8 (2)T|2026-2026|270000|n|197a9161329a|7|coupe|Ferrari
Ferrari F430|483|V.8|2004-2009|165000|m|1a594252214a|7|super|Ferrari
Ferrari California T|553|V.8 (2)T|2014-2017|145000|m|19796262425a|7|conv|Ferrari
Ferrari 488 Spider|660|V.8 (2)T|2015-2019|320000|m|1a6a7161218a|6|spider|Ferrari
Ferrari 458 Speciale A|597|V.8|2014-2015|1900000|m|1a5a5161216a|2|spider|Ferrari
Ferrari Scuderia Spider 16M|503|V.8|2009-2009|950000|m|1a4a4162214a|5|spider|Ferrari
Ferrari 296 Speciale A|880|V.6 (2)T + elétrico|2025-2026|530000|m|1a5a7154218a|6|spider|Ferrari
Ferrari F430 Spider|483|V.8|2005-2009|168000|m|1a594252214a|7|spider|Ferrari
Ferrari 458 Speciale|597|V.8|2013-2015|640000|m|1a5a5161216a|6|super|Ferrari
Ferrari 488 Pista Spider|720|V.8 (2)T|2019-2020|1300000|m|1a4a7151218a|2|spider|Ferrari
Ferrari F430 Scuderia|503|V.8|2007-2009|430000|m|1a4a4162214a|6|super|Ferrari
Ferrari 360 Challenge Stradale|420|V.8|2003-2004|480000|m|1a494153214a|6|super|Ferrari
Ferrari 458 Spider|562|V.8|2012-2015|245000|m|1a6a5162215a|7|spider|Ferrari
Ferrari 599 GTO|661|V.12|2011-2012|1800000|m|1a6a7161326a|2|coupe|Ferrari
Ferrari 599 GTB Fiorano|612|V.12|2006-2012|190000|m|1a6a6261324a|7|coupe|Ferrari
Ferrari GTC4Lusso|680|V.12|2016-2020|230000|m|2a998161957a|7|wagon|Ferrari
Ferrari 488 GTB|660|V.8 (2)T|2015-2019|290000|m|1a6a7161218a|7|super|Ferrari
Ferrari F12berlinetta|730|V.12|2012-2017|330000|m|1a7a7151326a|6|coupe|Ferrari
Ferrari 458 Italia|562|V.8|2010-2015|195000|m|1a6a5262215a|7|super|Ferrari
Ferrari F8 Spider|710|V.8 (2)T|2020-2023|490000|m|1a6a7151218a|6|spider|Ferrari
Ferrari 812 GTS|800|V.12|2020-2024|680000|m|1a6a7151218a|6|spider|Ferrari
Ferrari 12Cilindri Spider|830|V.12|2025-2026|500000|n|196a7151218a|6|spider|Ferrari
Ferrari SF90 Spider|986|V.8 (2)T + elétrico|2021-2024|520000|m|1a6a7153218a|6|spider|Ferrari
Ferrari SF90 Stradale XX|1013|V.8 (2)T + elétrico|2024-2025|1100000|m|1a6a7153218a|2|hyper|Ferrari
Ferrari Roma Spider|620|V.8 (2)T|2023-2025|270000|n|197a8161429a|7|conv|Ferrari
Ferrari Roma|620|V.8 (2)T|2020-2024|195000|m|1a7a9261328a|7|coupe|Ferrari
Ferrari 812 SuperFast|800|V.12|2017-2024|410000|m|1a7a8151328a|6|coupe|Ferrari
Ferrari SF90 XX Spider|1013|V.8 (2)T + elétrico|2024-2025|1250000|m|1a6a7153218a|2|spider|Ferrari
Ferrari Monza SP2|800|V.12|2019-2022|4200000|m|1a6a7151218a|2|spider|Ferrari
Ferrari Portofino M|620|V.8 (2)T|2021-2024|215000|m|1a7a8161429a|7|conv|Ferrari
Ferrari 812 Competizione Aperta|830|V.12|2022-2023|3300000|m|1a6a7151218a|2|spider|Ferrari
Ferrari Monza SP1|800|V.12|2019-2022|3300000|m|1a6a7151218a|2|spider|Ferrari
Ferrari Daytona SP3|830|V.12|2022-2024|4800000|m|1a6a7151218a|2|spider|Ferrari
Ferrari LaFerrari Aperta 70 Years|950|V.12 + elétrico|2016-2018|8000000|m|1a6a7151218a|2|spider|Ferrari
Ferrari 488 Pista|720|V.8 (2)T|2018-2020|780000|m|1a4a7151218a|5|super|Ferrari
Ferrari 296 GTB|819|V.6 (2)T + elétrico|2022-2026|340000|n|196a7154218a|6|super|Ferrari
Ferrari 296 GTS|819|V.6 (2)T + elétrico|2022-2026|375000|n|196a7154218a|6|spider|Ferrari
Fiat Abarth 600e|280|Elétrico|2024-2026|50000|n|2276975a8696|6|suv|Fiat
Fiat Abarth Punto Evo|180|1.4 T|2010-2013|11000|m|152755576334|9|hatch|Fiat
Fiat Abarth 500e|155|Elétrico|2023-2026|41000|n|1256975a6395|7|hatch|Fiat
Fiat Abarth 695 Turismo|184|1.4 T|2019-2024|30000|n|154796576374|8|hatch|Fiat
Fiat 500X Sport|150|1.3 T|2018-2023|22000|n|447377576663|8|suv|Fiat
Fiat Abarth 695 Esseesse Edition|184|1.4 T|2021-2024|33000|n|154796576374|8|hatch|Fiat
Fiat 600e|156|Elétrico|2023-2026|40000|n|3282985a8694|6|suv|Fiat
Fiat 500X Hybrid|130|1.5 + elétrico|2022-2024|27000|n|4472975a6673|7|suv|Fiat
Fiat 500e Cabrio La Prima|118|Elétrico|2021-2026|35000|n|2263885a4284|5|mini|Fiat
Ford Fusion Sport V6|325|V.6|2017-2019|16000|m|166676666355|8|sedan|Ford
Ford Mustang Shelby GT500 Super Snake Coupé|850|V.8 SC|2022-2022|165000|m|186a72513289|5|coupe|Ford
Ford Mustang Dark Horse SC Convertible|759|V.8 SC|2026-2026|115000|n|168a63514297|6|conv|Ford
Ford Focus RS|350|2.5 T|2016-2018|34000|m|174985656366|9|hatch|Ford
Ford Mustang Dark Horse SC|759|V.8 SC|2026-2026|105000|n|166a73513297|6|coupe|Ford
Ford Ranger Limited|255|V.6 Td|2022-2026|52000|n|776495657a86|8|pickup|Ford
Ford Mustang Shelby GT350R|526|V.8|2016-2020|75000|m|194a63624278|7|coupe|Ford
Ford Focus Active Wagon|153|1.0 T + elétrico|2020-2025|32000|n|4683966a9576|8|wagon|Ford
Ford Bronco Filson|380|V.6|2026-2026|52000|n|668695648686|8|suv|Ford
Ford Equator Titanium|367|1.5 T + elétrico|2022-2026|32000|n|468496676686|8|suv|Ford
Ford Equator Sport|218|1.5 T + elétrico|2021-2026|24000|n|467376696675|9|suv|Ford
Ford Expedition Platinum|440|V.6 (2)T|2025-2026|85000|n|46869463a796|7|suvg|Ford
Ford GT|550|V.8|2005-2006|420000|m|175a41522148|5|super|Ford
Ford Bronco Sport|245|2.0 T|2021-2026|40000|n|667496668676|8|suv|Ford
Ford Mustang GTD|800|V.8 SC|2025-2026|327000|n|167a725132a8|5|coupe|Ford
Ford Maverick Lobo|245|2.0 T|2025-2026|36000|n|775496647886|8|pickup|Ford
Ford Mustang GT 60th Anniversary|480|V.8|2025-2025|58000|n|166974624286|7|coupe|Ford
Ford Capri|340|Elétrico|2024-2026|46000|n|3484976a7596|6|suvc|Ford
Ford Explorer ST|400|V.6 T|2020-2026|61000|n|36789464a688|8|suvg|Ford
Ford Mustang Shelby GT500 Super Snake (2022)|830|V.8 SC|2020-2022|190000|m|186a72513289|5|coupe|Ford
Ford F-250 Limited|500|6.7 Td|2023-2026|100000|n|776495627a97|7|pickup|Ford
Ford Mustang Dark Horse|500|V.8|2024-2026|64000|n|166974624286|7|coupe|Ford
Ford Mustang Shelby GT500 Super Snake Speedster|830|V.8 SC|2022-2022|230000|m|178a61514299|5|conv|Ford
Ford Explorer Electric|340|Elétrico|2024-2026|45000|n|3484976aa696|7|suvg|Ford
Ford Edge Titanium|245|2.0 T|2019-2024|42000|n|467496668676|8|suv|Ford
Ford Edge L|245|2.0 T|2023-2026|33000|n|467496668686|8|suv|Ford
Ford Escape PHEV|250|2.5 + elétrico|2020-2026|42000|n|468396688676|8|suv|Ford
Ford Mondeo ST-Line|245|2.0 T|2022-2026|28000|n|167696667385|8|sedan|Ford
Ford S-Max|190|2.5 + elétrico|2021-2026|42000|n|26939669a675|7|van|Ford
Ford Edge ST|335|V.6 (2)T|2019-2024|46000|n|366794658678|8|suv|Ford
Ford Mustang Mach-e GT|480|Elétrico|2021-2026|58000|n|3485776a8786|7|suv|Ford
Ford Troller TX4|200|3.2 Td|2014-2021|20000|m|a75386667766|8|jeep|Ford
Ford Mustang GT|480|V.8|2024-2026|47000|n|166974624286|7|coupe|Ford
Ford Mustang GT Convertible|480|V.8|2024-2026|56000|n|168864624286|6|conv|Ford
Ford Puma ST|197|1.5 T|2020-2026|38000|n|366695668676|9|suv|Ford
Ford Focus ST|276|2.3 T|2019-2025|38000|n|174995666376|9|hatch|Ford
Ford GT Heritage Edition|660|V.6 (2)T|2022-2022|1240000|m|1a6a71622189|2|hyper|Ford
Ford Fiesta ST|197|1.5 T|2018-2023|24000|n|174775676366|9|hatch|Ford
Ford Focus|153|1.0 T + elétrico|2019-2025|29000|n|2654966a6376|8|hatch|Ford
Ford Fiesta|153|1.0 T + elétrico|2018-2023|23000|n|2654766a6365|9|hatch|Ford
Ford Evos 1st Edition|245|2.0 T|2021-2026|30000|n|467496667576|8|suvc|Ford
Ford F-150 Lightning|580|Elétrico|2022-2025|78000|n|7564966a7996|6|pickup|Ford
Ford Everest Platinum|255|V.6 Td|2022-2026|54000|n|668495668686|8|suv|Ford
Ford F-150 Shelby|775|V.8 SC|2021-2026|130000|n|777893517a87|5|pickup|Ford
Lynk & Co 10|789|Elétrico|2025-2026|42000|n|1288997a73a4|6|sedan|Geely
Lynk & Co 05|272|2.0 T|2020-2026|26000|n|447498757583|7|suvc|Geely
Lynk & Co 07|402|1.5 T + elétrico|2024-2026|24000|n|147678787393|7|sedan|Geely
Geely Galaxy M8|880|1.5 T + elétrico|2025-2026|28000|n|447598676793|8|suv|Geely
Lynk & Co 09|519|2.0 T + elétrico|2021-2026|38000|n|448598768784|7|suv|Geely
Lynk & Co 06|255|1.5 T + elétrico|2023-2026|20000|n|447378786683|8|suv|Geely
Lynk & Co 07 GT|402|1.5 T + elétrico|2026-2026|28000|n|247598789593|7|wagon|Geely
Lynk & Co 900|856|2.0 T + elétrico|2025-2026|48000|n|44869866a794|7|suvg|Geely
Lynk & Co 08|612|1.5 T + elétrico|2023-2026|28000|n|447598776793|8|suv|Geely
Zeekr 001|789|Elétrico|2021-2026|46000|n|2287997a9597|6|wagon|Geely
Zeekr 007|646|Elétrico|2024-2026|32000|n|1287997a73a7|6|sedan|Geely
Zeekr 001 FR|1265|Elétrico|2023-2026|108000|n|2299987895a8|5|wagon|Geely
Lynk & Co 02|268|Elétrico|2018-2023|26000|n|3273897a7573|6|suvc|Geely
Lynk & Co 03|272|2.0 T|2019-2026|23000|n|147678767383|7|sedan|Geely
Geely Xingrui L Plus|272|2.0 T|2021-2026|20000|n|147678767383|7|sedan|Geely
Geely Galaxy A7 EV|218|Elétrico|2025-2026|13000|n|1274797a6393|7|sedan|Geely
Geely Galaxy TT|570|Elétrico|2026-2026|26000|n|1276997a7393|6|sedan|Geely
Geely Xingyue L Plus|313|2.0 T + elétrico|2021-2026|26000|n|447498786683|8|suv|Geely
Geely EX2|116|Elétrico|2024-2026|14000|n|2253697a4293|7|mini|Geely
Geely Galaxy Starshine 7|418|1.5 T + elétrico|2025-2026|18000|n|147678786383|8|sedan|Geely
Zeekr 7X|638|Elétrico|2024-2026|34000|n|3285997a87a7|7|suv|Geely
Zeekr 8X|1400|2.0 T + elétrico|2026-2026|66000|n|448a97668797|7|suv|Geely
Geely Galaxy V900|456|1.5 T + elétrico|2026-2026|40000|n|24949877a693|7|van|Geely
Geely Galaxy M7|330|1.5 T + elétrico|2026-2026|20000|n|447478776683|8|suv|Geely
Zeekr X|428|Elétrico|2023-2026|34000|n|3284997a87a7|7|suv|Geely
Geely Galaxy M9|880|1.5 T + elétrico|2025-2026|34000|n|44859867a794|8|suvg|Geely
Zeekr 9X|1381|2.0 + elétrico|2025-2026|82000|n|44869766a797|7|suvg|Geely
Zeekr Mix|415|Elétrico|2024-2026|40000|n|2294997aa6a6|6|van|Geely
Zeekr 009|544|Elétrico|2022-2026|66000|n|2295987aa6a7|5|van|Geely
Geely Galaxy Starshine 8|376|1.5 T + elétrico|2025-2026|24000|n|147578787393|7|sedan|Geely
Zeekr 007 GT|645|Elétrico|2025-2026|38000|n|2287997a95a7|6|wagon|Geely
Geely Galaxy Starshine 6|376|1.5 T + elétrico|2025-2026|13000|n|147578786383|8|sedan|Geely
Geely Galaxy L6|390|1.5 T + elétrico|2023-2026|17000|n|147678786383|8|sedan|Geely
Geely Galaxy L7|660|1.5 T + elétrico|2023-2026|22000|n|327579776793|7|suv|Geely
Geely Galaxy A7|238|2.0 + elétrico|2025-2026|14000|n|147578796383|8|sedan|Geely
Geely Boyue L|234|2.0 T|2021-2026|17000|n|446478766673|8|suv|Geely
Geely Galaxy E5|218|Elétrico|2024-2026|17000|n|3273797a6693|7|suv|Geely
Geely Galaxy E8|637|Elétrico|2024-2026|28000|n|1277997a7393|6|sedan|Geely
Geely Galaxy Starship 7|390|1.5 T + elétrico|2024-2026|15000|n|447478776683|8|suv|Geely
Geely Okavango|234|2.0 T|2020-2026|20000|n|447478766683|8|suv|Geely
Geely Xingyue L Hi-X|242|1.5 T + elétrico|2021-2026|22000|n|447378786683|8|suv|Geely
Geely Starray|234|2.0 T|2022-2026|26000|n|447498766693|8|suv|Geely
Genesis GV80 Coupe|413|V.6 (2)T + elétrico|2024-2026|82000|n|4484a4877598|6|suvc|Genesis
Genesis G90 e-Supercharged|409|V.6 T + elétrico|2023-2026|101000|n|13a5a4877398|6|sedan|Genesis
Genesis GV60|483|Elétrico|2022-2026|55000|n|3285a78a8798|6|suv|Genesis
Genesis G80 Sport|375|V.6 (2)T|2022-2026|72000|n|1487a5857398|6|sedan|Genesis
Genesis GV90|657|Elétrico|2026-2026|110000|n|3196a68a97a8|6|suv|Genesis
Genesis GV70|375|V.6 (2)T|2022-2026|61000|n|4486a5848688|7|suv|Genesis
Genesis G80 Electricfield|365|Elétrico|2023-2025|75000|n|1285a68a7398|5|sedan|Genesis
Genesis G70 Shooting Brake|365|V.6 (2)T|2022-2025|56000|n|2487a5859588|7|wagon|Genesis
Genesis G70|365|V.6 (2)T|2022-2026|50000|n|1487a5857388|7|sedan|Genesis
Genesis GV70 Electricfield|483|Elétrico|2023-2025|67000|n|3285a68a8798|6|suv|Genesis
Genesis GV80|413|V.6 (2)T + elétrico|2024-2026|78000|n|4484a4878798|7|suv|Genesis
GMC Sierra 1500 Denali|481|V.8|2022-2026|82000|n|776592617a97|7|pickup|GMC
GMC Terrain Denali|262|2.0 T|2025-2026|43000|n|467495658687|8|suv|GMC
GMC Acadia Denali Ultimate|328|2.5 T|2024-2026|60000|n|468594658687|8|suv|GMC
GMC Hummer H1 Alpha|300|V.8 Td|2006-2006|130000|m|a75462537739|5|jeep|GMC
GMC Yukon Denali|420|V.8|2021-2026|83000|n|46869262a787|7|suvg|GMC
GMC Hummer EV SUV Edition 1|1000|Elétrico|2022-2025|110000|n|329795689798|6|suv|GMC
GMC Sierra Denali EV|754|Elétrico|2024-2026|92000|n|7576956a79a8|6|pickup|GMC
GMC Sierra 2500HD Denali|470|V.8 Td|2024-2026|80000|n|776492617a97|7|pickup|GMC
GMC Hummer EV Edition 1|1000|Elétrico|2022-2025|105000|n|757695687998|6|pickup|GMC
GMC Canyon Denali|308|V.6|2023-2026|52000|n|776494647a87|8|pickup|GMC
Gordon Murray T.33 Spyder|615|V.12|2024-2026|2600000|m|1a6a7161218a|2|spider|Gordon Murray
Gordon Murray T.33|615|V.12|2023-2026|2200000|m|1a6a7161218a|2|hyper|Gordon Murray
Gordon Murray T.50|663|V.12|2022-2024|4500000|m|1a6a7161218a|2|hyper|Gordon Murray
GWM Wey V9X|597|2.0 T + elétrico|2026-2026|55000|n|44869666a794|7|suvg|GWM
GWM ORA 05|204|Elétrico|2026-2026|17000|n|2254786a6393|7|hatch|GWM
GWM Haval H10|598|1.5 T + elétrico|2026-2026|25000|n|747577676793|8|suv|GWM
GWM Wey V8X|724|Elétrico|2026-2026|48000|n|3287986a87a4|6|suv|GWM
GWM Cannon HIT-4|415|2.0 T + elétrico|2024-2026|38000|n|756497657894|7|pickup|GWM
GWM ORA 05 GT|204|Elétrico|2026-2026|19000|n|2254786a6393|7|hatch|GWM
GWM ORA 07|408|Elétrico|2022-2026|26000|n|1275986a7393|6|sedan|GWM
GWM ORA 03|138|Elétrico|2020-2026|18000|n|2254686a4283|6|mini|GWM
GWM ORA 07 Touring|408|Elétrico|2026-2026|27000|n|2275986a9593|6|wagon|GWM
GWM Haval H5|280|1.5 T + elétrico|2026-2026|22000|n|447377686683|8|suv|GWM
GWM Haval F7|201|2.0 T|2019-2026|20000|n|447477666683|8|suv|GWM
GWM Haval Xiaolong Max|393|1.5 T + elétrico|2023-2026|25000|n|447477676693|8|suv|GWM
GWM Haval H9|181|2.4 Td|2024-2026|29000|n|447397676694|8|suv|GWM
GWM Haval Raptor Plus PHEV|443|1.5 T + elétrico|2024-2026|26000|n|747597676793|8|suv|GWM
GWM Haval H6 PHEV|393|1.5 T + elétrico|2022-2026|25000|n|447477676693|8|suv|GWM
GWM Tank 700 Hi4|517|V.6 T + elétrico|2024-2026|60000|n|956596657895|6|jeep|GWM
GWM Tank 800|517|V.6 T + elétrico|2026-2026|72000|n|956596657895|6|jeep|GWM
GWM Tank 500 Hi4|408|2.0 T + elétrico|2024-2026|50000|n|956496657895|6|jeep|GWM
GWM Tank 300 Hi4-T|346|2.0 T + elétrico|2024-2026|38000|n|956497667795|7|jeep|GWM
GWM Haval H6 GT PHEV|393|1.5 T + elétrico|2022-2026|26000|n|447497677593|7|suvc|GWM
GWM Wey Gaoshin|416|1.5 T + elétrico|2022-2026|42000|n|24949767a693|6|van|GWM
GWM Wey Mocha|416|1.5 T + elétrico|2022-2026|40000|n|448497678794|7|suv|GWM
GWM Tank 400 Hi4-T|405|2.0 T + elétrico|2023-2026|42000|n|956497657895|6|jeep|GWM
GWM Wey Lanshan|416|1.5 T + elétrico|2023-2026|42000|n|448497678794|7|suv|GWM
Hennessey Venom F5 Roadster|1817|V.8 (2)T|2022-2026|3000000|m|1a6a7131218a|2|spider|Hennessey
Hennessey Venom F5|1817|V.8 (2)T|2021-2026|2100000|m|1a6a7131218a|2|hyper|Hennessey
Hennessey Blackbird|850|V.8|2026-2026|400000|n|176a7131218a|5|super|Hennessey
Hennessey Venom F5 Revolution Roadster|1817|V.8 (2)T|2025-2026|3300000|m|1a6a7131218a|2|spider|Hennessey
Hennessey Venom F5-M|2031|V.8 (2)T|2025-2026|2650000|m|1a6a7131218a|2|hyper|Hennessey
Honda Super-N|94|Elétrico|2026-2026|24000|n|26468a9a4295|9|mini|Honda
Honda Civic Si Coupe|205|1.5 T|2017-2020|21000|m|186689974264|9|coupe|Honda
Honda Passport Trailsport|280|V.6|2025-2026|50000|n|788598958685|9|suv|Honda
Honda Integra Type R|200|1.8|1997-2001|45000|m|194847874227|9|coupe|Honda
Honda Accord V6|280|V.6|2008-2017|13000|m|186678966334|10|sedan|Honda
Honda NSX-R|280|V.6|2002-2005|420000|m|19494486214a|5|super|Honda
AFEELA Honda 1|480|Elétrico|2026-2026|98000|n|1496999a73a6|7|sedan|Honda
Honda S2000 Ultimate Edition|218|2.0|2009-2009|75000|m|196856974238|9|conv|Honda
Honda Pilot Elite|285|V.6|2023-2026|54000|n|48859895a685|9|suvg|Honda
Honda Prelude|200|2.0 + elétrico|2026-2026|43000|n|1876999a4285|9|coupe|Honda
Honda Civic G10|174|1.5 T|2016-2021|17000|m|186589976354|10|sedan|Honda
Honda Accord e:HEV|212|2.0 + elétrico|2023-2026|35000|n|1884999a7385|9|sedan|Honda
Honda CR-V e:FCEV|174|Hidrogênio + elétrico|2025-2026|50000|n|488398968685|9|suv|Honda
Honda HR-V e:HEV|130|1.5 + elétrico|2021-2026|32000|n|4882999a6675|10|suv|Honda
Honda Civic e:HEV Sport Touring|200|2.0 + elétrico|2025-2026|34000|n|2865999a6385|10|hatch|Honda
Honda Prologue Elite|288|Elétrico|2024-2026|58000|n|36839a9a8695|8|suv|Honda
Honda Jazz e:HEV|130|1.5 + elétrico|2020-2026|28000|n|2854999a6374|10|hatch|Honda
Honda Inspire e:PHEV|212|2.0 + elétrico|2021-2026|29000|n|1874999a7375|9|sedan|Honda
Honda Odyssey Absolute|185|2.0 + elétrico|2022-2026|38000|n|28939999a684|9|van|Honda
Honda S660 Model X Version Z|65|0.7 T|2021-2022|24000|m|185879982174|9|spider|Honda
Honda ZR-V e:HEV|184|2.0 + elétrico|2022-2026|36000|n|488399998685|10|suv|Honda
Honda Ridgeline HPD|280|V.6|2021-2026|48000|n|796498947a75|9|pickup|Honda
Honda CR-V Sport Touring|212|2.0 + elétrico|2023-2026|40000|n|488399998685|9|suv|Honda
Honda e:NY1|201|Elétrico|2023-2025|44000|n|36839a9a8695|8|suv|Honda
Honda e|152|Elétrico|2020-2024|24000|n|26548a9a4284|8|mini|Honda
Honda NSX Type S|600|V.6 (2)T + elétrico|2022-2022|225000|m|196a76942186|5|super|Honda
Hyundai Ioniq 5 XRT|325|Elétrico|2025-2026|56000|n|5484998a8695|7|suv|Hyundai
Hyundai Ioniq 9|429|Elétrico|2026-2026|66000|n|3484988aa795|7|suvg|Hyundai
Hyundai Ioniq 6 N|630|Elétrico|2026-2026|68000|n|147a988a7397|7|sedan|Hyundai
Hyundai Ioniq 3|143|Elétrico|2026-2026|30000|n|2453998a6395|8|hatch|Hyundai
Hyundai Tucson|292|1.6 T + elétrico|2021-2026|42000|n|468498888675|8|suv|Hyundai
Hyundai Nexo Fuel Cell|253|Hidrogênio + elétrico|2026-2026|65000|n|468397868685|8|suv|Hyundai
Hyundai Palisade Hybrid|329|2.5 T + elétrico|2026-2026|52000|n|46849787a685|8|suvg|Hyundai
Hyundai Veloster N|275|2.0 T|2019-2022|30000|n|174987866365|9|hatch|Hyundai
Hyundai Elantra|201|1.6 T|2024-2026|28000|n|167598877384|8|sedan|Hyundai
Hyundai Santa Cruz|281|2.5 T|2022-2026|38000|n|775498847885|8|pickup|Hyundai
Hyundai i30 N-Line Tourer|160|1.5 T + elétrico|2020-2024|28000|n|267498889574|8|wagon|Hyundai
Hyundai Kona N-Line|214|Elétrico|2021-2026|34000|n|3483998a8685|8|suv|Hyundai
Hyundai i30 N-Line Fastback|160|1.5 T + elétrico|2020-2024|29000|n|265598886375|9|hatch|Hyundai
Hyundai i30 N-Line|160|1.5 T + elétrico|2020-2024|28000|n|265598886374|9|hatch|Hyundai
Hyundai Elantra N|280|2.0 T|2022-2026|35000|n|176897867385|8|sedan|Hyundai
Hyundai Ioniq 5 N|630|Elétrico|2024-2026|66000|n|2479988a8797|7|suv|Hyundai
Hyundai Sonata N-Line|290|2.5 T|2020-2026|36000|n|167698867375|8|sedan|Hyundai
Hyundai SantaFé|296|V.6|2019-2026|42000|n|46759785a675|8|suvg|Hyundai
Hyundai Grandeur|296|V.6|2023-2026|36000|n|167697867385|8|sedan|Hyundai
Hyundai Ioniq 5|325|Elétrico|2022-2026|44000|n|3484998a8695|7|suv|Hyundai
Hyundai Kona N|280|2.0 T|2021-2023|36000|n|366797858675|9|suv|Hyundai
Hyundai Ioniq 6|325|Elétrico|2023-2025|46000|n|1485998a7395|7|sedan|Hyundai
Hyundai i30 N Fastback|280|2.0 T|2021-2024|38000|n|174997866375|9|hatch|Hyundai
Hyundai Staria|272|V.6|2021-2026|42000|n|26849785a674|8|van|Hyundai
Hyundai i30 N|280|2.0 T|2021-2024|37000|n|174997866375|9|hatch|Hyundai
Infiniti QX-65|268|2.0 T|2026-2026|56000|n|438495658687|6|suv|Infiniti
Infiniti QX-55|268|2.0 T|2022-2025|53000|n|438495657577|6|suvc|Infiniti
Infiniti Q-50 Red Sport 400|400|V.6 (2)T|2016-2024|34000|m|137785657367|6|sedan|Infiniti
Infiniti QX-60|268|2.0 T|2022-2026|53000|n|43849565a687|6|suvg|Infiniti
Infiniti FX-50|390|V.8|2009-2013|17000|m|435553636636|8|suv|Infiniti
Infiniti QX-80|450|V.6 (2)T|2025-2026|90000|n|43869463a798|6|suvg|Infiniti
Infiniti QX-50|268|2.0 T|2019-2025|46000|n|437496658677|7|suv|Infiniti
Infiniti Q-60 Red Sport 600|400|V.6 (2)T|2017-2022|36000|m|136885654267|6|coupe|Infiniti
Isuzu MU-X|188|3.0 Td|2021-2026|38000|n|677498978674|9|suv|Isuzu
Isuzu MU-X X-Terrain|188|3.0 Td|2021-2026|44000|n|977498978674|9|suv|Isuzu
Isuzu D-MAX X-Terrain|188|3.0 Td|2020-2026|44000|n|a85398967a74|9|pickup|Isuzu
Isuzu D-MAX|188|3.0 Td|2020-2026|34000|n|785398967a74|9|pickup|Isuzu
Jaguar XF P300 R-Dynamic|296|2.0 T + elétrico|2021-2024|50000|n|128592397378|5|sedan|Jaguar
Jaguar XJ220|542|V.6 (2)T|1992-1994|600000|m|195a2122214a|2|super|Jaguar
Jaguar I-Pace EV400|395|Elétrico|2018-2024|42000|m|3184943a8687|5|suv|Jaguar
Jaguar Type 01|1030|Elétrico|2026-2026|150000|n|1199923873a9|3|sedan|Jaguar
Jaguar XF P300 SportBrake|296|2.0 T + elétrico|2021-2024|54000|n|228592399588|5|wagon|Jaguar
Jaguar XE P300 R-Dynamic|296|2.0 T + elétrico|2021-2024|46000|n|128593397378|5|sedan|Jaguar
Jaguar E-Pace P300e R-Dynamic|309|1.5 T + elétrico|2021-2024|52000|n|428492388678|6|suv|Jaguar
Jaguar XJ R575|575|V.8 SC|2018-2019|52000|m|128982317368|5|sedan|Jaguar
Jaguar XKR-S|550|V.8 SC|2012-2015|42000|m|126972324247|5|coupe|Jaguar
Jaguar F-Pace P400e|404|2.0 T + elétrico|2021-2025|68000|n|428492378788|5|suv|Jaguar
Jaguar F-Pace SVR|550|V.8 SC|2021-2025|92000|n|317892319789|6|suv|Jaguar
Jaguar F-Type R|575|V.8 SC|2020-2024|104000|n|135a92314289|5|coupe|Jaguar
Jeep Commander Blackhawk|272|2.0 T|2024-2026|42000|n|457594458686|7|suv|Jeep
Jeep Wagoneer S|600|Elétrico|2024-2025|72000|n|3386944a8796|6|suv|Jeep
Jeep Grand Wagoneer|510|IN.6 (2)T|2022-2026|98000|n|44869243a797|6|suvg|Jeep
Jeep Gladiator Mojave|285|V.6|2020-2026|55000|n|a66493447a86|7|pickup|Jeep
Jeep Avenger 4xe|145|1.2 T + elétrico|2025-2026|34000|n|6582944a8686|7|suv|Jeep
Jeep Compass Summit 4xe|375|Elétrico|2026-2026|50000|n|5384954a8696|6|suv|Jeep
Jeep Commander Overland|200|2.2 Td|2022-2026|44000|n|457494478686|7|suv|Jeep
Jeep Cherokee Overland|213|1.6 T + elétrico|2026-2026|44000|n|457494498686|7|suv|Jeep
Jeep Grand Cherokee Summit 4xe|375|2.0 T + elétrico|2022-2025|66000|n|658493478686|7|suv|Jeep
Jeep Grand Cherokee Trackhawk|707|V.8 SC|2018-2021|82000|m|758982318776|7|suv|Jeep
Jeep Grand Cherokee L Summit|357|V.8|2021-2024|62000|n|45859243a686|7|suvg|Jeep
Jeep Renegade S|185|1.3 T|2022-2026|24000|n|457474466685|8|suv|Jeep
Jeep Wagoneer|420|IN.6 (2)T|2022-2025|66000|n|45869344a786|7|suvg|Jeep
Kia EV5 GT|302|Elétrico|2025-2026|46000|n|3483998a8695|7|suv|Kia
Kia EV5|218|Elétrico|2024-2026|30000|n|3473998a6695|8|suv|Kia
Kia Niro PHEV|180|1.6 + elétrico|2022-2026|36000|n|468398898685|9|suv|Kia
Kia Telluride|329|2.5 T + elétrico|2026-2026|52000|n|46849787a685|8|suvg|Kia
Kia Seltos|196|1.6 T|2024-2026|28000|n|467498866684|9|suv|Kia
Kia XCeed|160|1.6 + elétrico|2020-2026|33000|n|468398898675|9|suv|Kia
Kia PV5|163|Elétrico|2025-2026|36000|n|2492998aa694|7|van|Kia
Kia EV3 GT|288|Elétrico|2025-2026|44000|n|3483998a8695|7|suv|Kia
Kia EV4 GT|288|Elétrico|2026-2026|46000|n|1485998a7395|7|sedan|Kia
Kia EV6 GT|641|Elétrico|2022-2026|66000|n|3486988a8795|7|suv|Kia
Kia K4 Hatchback|190|1.6 T|2025-2026|26000|n|265598876384|9|hatch|Kia
Kia EV6|320|Elétrico|2022-2026|48000|n|3484998a8695|7|suv|Kia
Kia K9|365|V.6 T|2021-2026|50000|n|168797857375|7|sedan|Kia
Kia EV4|201|Elétrico|2025-2026|38000|n|1484998a7395|7|sedan|Kia
Kia Tasman|282|2.5 T|2025-2026|42000|n|775498847a85|8|pickup|Kia
Kia EV3|201|Elétrico|2024-2026|36000|n|3483998a8695|8|suv|Kia
Kia K8|296|V.6|2021-2026|34000|n|167697867375|8|sedan|Kia
Kia EV9 GT|501|Elétrico|2025-2026|74000|n|3484988aa795|7|suvg|Kia
Kia Sportage PHEV|261|1.6 T + elétrico|2022-2026|42000|n|468398888685|8|suv|Kia
Kia ProCeed GT|206|1.6 T|2019-2025|36000|n|267598879575|8|wagon|Kia
Kia K4|190|1.6 T|2025-2026|26000|n|167598877384|8|sedan|Kia
Kia Cerato GT|206|1.6 T|2019-2024|24000|n|167578877374|8|sedan|Kia
Kia Ceed GT|206|1.6 T|2019-2025|34000|n|265698876375|9|hatch|Kia
Kia Forte GT|201|1.6 T|2020-2024|25000|n|167578877374|8|sedan|Kia
Kia K5|290|2.5 T|2021-2026|33000|n|167698867375|8|sedan|Kia
Kia K3|154|2.0|2019-2024|18000|n|167478876374|9|sedan|Kia
Kia Sorento PHEV|261|1.6 T + elétrico|2021-2026|51000|n|46839788a675|8|suvg|Kia
Kia Carnival|261|1.6 T + elétrico|2024-2026|50000|n|26939788a685|7|van|Kia
Kia EV9|380|Elétrico|2024-2026|60000|n|3484988aa695|7|suvg|Kia
Kia Soul GT|150|2.0|2020-2025|22000|n|265578876374|9|hatch|Kia
Kia Mohave|253|V.6 Td|2019-2025|42000|n|467497868675|8|suv|Kia
Kia Stinger GT|368|V.6 (2)T|2018-2023|42000|n|168687857465|8|fast|Kia
Kia Niro EV|208|Elétrico|2022-2026|42000|n|3483998a8695|7|suv|Kia
Koenigsegg Gemera|2269|V.8 + elétrico|2024-2026|2000000|m|1aaa915274aa|2|fast|Koenigsegg
Koenigsegg Agera RS|1380|V.8 (2)T|2016-2018|5500000|m|1a5a7151218a|2|hyper|Koenigsegg
Koenigsegg CC850|1385|V.8 (2)T|2023-2026|3700000|m|1a6a7151218a|2|hyper|Koenigsegg
Koenigsegg Jesko Absolut|1603|V.8 (2)T|2022-2025|3400000|m|1a6a7151218a|2|hyper|Koenigsegg
Koenigsegg CC850 GT1|1385|V.8 (2)T|2026-2026|4200000|m|1a6a7151218a|2|hyper|Koenigsegg
Koenigsegg CCXR|1018|V.8 (2)T|2008-2010|3200000|m|1a5a4151214a|2|hyper|Koenigsegg
KTM X-Bow RR|300|2.0 T|2013-2019|85000|m|161a13661127|2|track|KTM
KTM X-Bow R|300|2.0 T|2011-2019|75000|m|161a12661127|2|track|KTM
KTM X-Bow GT-XR|495|2.5 T|2023-2026|330000|n|166971642187|5|super|KTM
Lamborghini Fenomeno Roadster|1080|V.12 + elétrico|2026-2026|4200000|m|1a6a7152218a|2|spider|Lamborghini
Lamborghini Temerario Spyder|920|V.8 (2)T + elétrico|2026-2026|400000|n|186a7153218a|6|spider|Lamborghini
Lamborghini Revuelto SV|1065|V.12 + elétrico|2026-2026|900000|m|1a5a7152218a|5|super|Lamborghini
Lamborghini Diablo VT SE|550|V.12|1993-1995|480000|m|195a2152213a|6|super|Lamborghini
Lamborghini Reventon Roadster|640|V.12|2009-2010|2400000|m|1a5a4161214a|2|spider|Lamborghini
Lamborghini Urus SE Performance|812|V.8 (2)T + elétrico|2026-2026|295000|n|47a7915397aa|7|suv|Lamborghini
Lamborghini Gallardo Super Trofeo Stradale|570|V.10|2010-2013|270000|m|194a5161215a|6|super|Lamborghini
Lamborghini Fenomeno|1080|V.12 + elétrico|2025-2026|3500000|m|1a6a7152218a|2|hyper|Lamborghini
Lamborghini Reventon|640|V.12|2008-2009|2000000|m|1a5a4161214a|2|hyper|Lamborghini
Lamborghini Gallardo Squadra Corse|570|V.10|2013-2013|290000|m|196a5161216a|6|super|Lamborghini
Lamborghini Murcielago SuperVeloce|670|V.12|2009-2010|480000|m|195a4161214a|6|super|Lamborghini
Lamborghini Gallardo Spider Performance|570|V.10|2011-2013|240000|m|196a5161215a|6|spider|Lamborghini
Lamborghini Murcielago Versace|640|V.12|2006-2008|330000|m|195a4151214a|6|super|Lamborghini
Lamborghini Murcielago Roadster|640|V.12|2004-2010|340000|m|195a4151214a|6|spider|Lamborghini
Lamborghini Diablo GT|598|V.12|1999-2000|1500000|m|1a5a2151214a|2|hyper|Lamborghini
Lamborghini Temerario|920|V.8 (2)T + elétrico|2026-2026|361600|n|186a7153218a|6|super|Lamborghini
Lamborghini Revuelto|1015|V.12 + elétrico|2024-2026|613000|n|186a7152218a|5|super|Lamborghini
Lamborghini Mach 250 VRT (trator)|242|6 cilindros|2012-2020|75000|m|a83134841a34|3|trator|Lamborghini
Lamborghini Urus S|660|V.8 (2)T|2023-2024|245000|n|47989161979a|7|suv|Lamborghini
Lamborghini Urus Se|800|V.8 (2)T + elétrico|2024-2026|262600|n|47a79153979a|7|suv|Lamborghini
Lamborghini Huracan STO|631|V.10|2021-2022|430000|m|194a7161218a|6|super|Lamborghini
Lamborghini Sian FKP37 Roadster|808|V.12 + elétrico|2020-2022|4300000|m|1a6a7151218a|2|spider|Lamborghini
Lamborghini Urus Performante|660|V.8 (2)T|2023-2024|275000|n|37899161949a|7|suv|Lamborghini
Lamborghini Sian FKP37|808|V.12 + elétrico|2020-2021|3900000|m|1a6a7151218a|2|hyper|Lamborghini
Lamborghini Huracan Tecnica|640|V.10|2023-2024|320000|m|196a7161218a|6|super|Lamborghini
Lamborghini Centenário Roadster|770|V.12|2017-2018|3400000|m|1a6a7151218a|2|spider|Lamborghini
Lamborghini Huracan Sterrato|640|V.10|2023-2024|330000|m|796a7161218a|6|super|Lamborghini
Lamborghini Huracan EVO Spyder|631|V.10|2019-2023|280000|m|196a7161218a|6|spider|Lamborghini
Lamborghini Huracan EVO|631|V.10|2019-2023|255000|m|196a7161218a|6|super|Lamborghini
Lamborghini Countach|819|V.12 + elétrico|2022-2022|3200000|m|1a6a7151218a|2|hyper|Lamborghini
Lamborghini Aventador SVJ|770|V.12|2019-2021|680000|m|1a4a7151218a|5|super|Lamborghini
Lamborghini Aventador Ultimae|770|V.12|2021-2022|640000|m|1a6a7151218a|5|super|Lamborghini
Lamborghini Aventador Ultimae Roadster|770|V.12|2021-2022|700000|m|1a6a7151218a|5|spider|Lamborghini
Lamborghini Centenário|770|V.12|2016-2017|2700000|m|1a6a5151216a|2|hyper|Lamborghini
Lamborghini Aventador SVJ Roadster|770|V.12|2019-2021|780000|m|1a4a7151218a|5|spider|Lamborghini
Land Rover Range Rover Sport SV|635|V.8 (2)T + elétrico|2024-2026|182000|n|548992319499|5|suv|Land Rover
Land Rover Range Rover Sport Electric|550|Elétrico|2026-2026|130000|n|5195933a97a8|5|suv|Land Rover
Land Rover Range Rover Sport Autobiography P550e|550|IN.6 + elétrico|2023-2026|118000|n|649592369798|6|suv|Land Rover
Land Rover Defender 110 X V8|425|V.8|2020-2026|106000|n|a65492317888|5|jeep|Land Rover
Land Rover Range Rover Autobiography P550e|550|IN.6 + elétrico|2022-2026|142000|n|649592369799|5|suvg|Land Rover
Land Rover Defender 130 V8|500|V.8|2023-2026|120000|n|a66592317898|5|jeep|Land Rover
Land Rover Range Rover Evoque Autobiography P300e|309|1.5 T + elétrico|2021-2026|62000|n|658492388688|7|suv|Land Rover
Land Rover Range Rover Electric|542|Elétrico|2026-2026|160000|n|5195923a97a9|5|suvg|Land Rover
Land Rover Range Rover SV P615|615|V.8 (2)T + elétrico|2022-2026|235000|n|548991329499|5|suvg|Land Rover
Land Rover Defender Works V8 Trophy|405|V.8|2021-2022|190000|m|a75492317889|5|jeep|Land Rover
Land Rover Range Rover Velar Autobiography P400e|404|2.0 T + elétrico|2021-2026|76000|n|658492378788|6|suv|Land Rover
Land Rover Discovery Sport P300e|309|1.5 T + elétrico|2021-2026|56000|n|658492388688|7|suv|Land Rover
Land Rover Discovery P360|360|IN.6 + elétrico|2021-2026|72000|n|658492378688|6|suv|Land Rover
Lexus TZ 550e|454|Elétrico|2026-2026|78000|n|3685a8aa8798|8|suv|Lexus
Lexus GS-F|471|V.8|2016-2020|52000|m|188896a37368|9|sedan|Lexus
Lexus ES 350h|244|2.5 + elétrico|2026-2026|46000|n|1885a8a97388|9|sedan|Lexus
Lexus NX 450h+|302|2.5 + elétrico|2022-2026|62000|n|4884a7a88688|9|suv|Lexus
Lexus RZ 550e|408|Elétrico|2026-2026|62000|n|3684a8aa8798|8|suv|Lexus
Lexus ES 500e|313|Elétrico|2026-2026|54000|n|1685a9aa7398|8|sedan|Lexus
Lexus LFA|585|V.10|2011-2012|900000|m|1a5a52a1216a|5|super|Lexus
Lexus IS 350 F-Sport|311|V.6|2021-2026|47000|n|1886a7a67378|9|sedan|Lexus
Lexus RX 500h F-Sport|371|2.4 T + elétrico|2023-2026|66000|n|4884a7a78688|9|suv|Lexus
Lexus TX 550h+|406|V.6 + elétrico|2024-2026|80000|n|4884a6a7a798|9|suvg|Lexus
Lexus UX 300h F-Sport|196|2.0 + elétrico|2025-2026|40000|n|4883a8a98687|10|suv|Lexus
Lexus ES 350 F-Sport|311|V.6|2019-2025|46000|n|1876a7a67378|9|sedan|Lexus
Lexus UX 300e|201|Elétrico|2021-2025|42000|n|3683a9aa8687|9|suv|Lexus
Lexus RX 450hL Luxury|308|V.6 + elétrico|2018-2022|55000|n|488497a88668|9|suv|Lexus
Lexus LC 500 Convertible|471|V.8|2021-2026|106000|n|188895a34288|8|conv|Lexus
Lexus LX 600|415|V.6 (2)T|2022-2026|108000|n|6785a6a4a798|9|suvg|Lexus
Lexus LM 500h|354|V.6 + elétrico|2024-2026|135000|n|27a4a6a7a698|5|van|Lexus
Lexus LC 500|471|V.8|2018-2026|100000|n|1869a5a34288|8|coupe|Lexus
Lexus GX 550|349|V.6 (2)T|2024-2026|67000|n|6885a7a48688|9|suv|Lexus
Lexus LBX|136|1.5 + elétrico|2024-2026|36000|n|4882a8aa8687|10|suv|Lexus
Lexus RC-F Sport|471|V.8|2015-2025|72000|n|186995a34278|8|coupe|Lexus
Lincoln Corsair Hybrid|302|2.0 T + elétrico|2020-2026|45000|n|448495688677|7|suv|Lincoln
Lincoln Nautilus Black Label|310|2.0 T + elétrico|2024-2026|60000|n|448494688687|7|suv|Lincoln
Lincoln Zephyr|245|2.0 T|2022-2026|34000|n|147695667387|7|sedan|Lincoln
Lincoln Aviator Black Label|400|V.6 (2)T|2020-2026|70000|n|44869464a687|7|suvg|Lincoln
Lincoln Navigator Black Label|440|V.6 (2)T|2025-2026|115000|n|43859363a798|6|suvg|Lincoln
Lotus Evora 410|416|V.6|2017-2021|80000|m|154a72442179|6|super|Lotus
Lotus Elise 240 Sport Final Edition|240|1.8 SC|2017-2021|48000|m|194973462169|7|spider|Lotus
Lotus Emira|400|V.6 SC|2023-2026|104000|n|154a72452189|6|super|Lotus
Lotus Exige 420 Sport Final Edition|420|V.6 SC|2018-2021|88000|m|194a72442179|6|super|Lotus
Lotus Emira Sport|420|2.0 T|2024-2026|96000|n|154a72442189|6|super|Lotus
Lotus Evija|2000|Elétrico|2024-2026|2300000|m|1a6a7148218a|1|hyper|Lotus
Lotus Emeya|905|Elétrico|2024-2026|150000|n|11a8934874a9|4|fast|Lotus
Lotus Eletre R|905|Elétrico|2023-2026|145000|n|218a934894a9|5|suv|Lotus
Lucid Gravity|1111|Elétrico|2025-2026|101000|n|31969658a7a8|4|suvg|Lucid
Lucid Air Dream Edition|1111|Elétrico|2021-2022|120000|m|1199965873a9|3|sedan|Lucid
Lucid Air Sapphire|1200|Elétrico|2024-2026|250000|n|11a9955873a9|3|sedan|Lucid
Maserati Grecale Trofeo|590|V.6 (2)T|2023-2026|112000|n|317992329799|5|suv|Maserati
Maserati GranTurismo MC Stradale|460|V.8|2011-2019|62000|m|126972334248|5|coupe|Maserati
Maserati Grecale Folgore|550|Elétrico|2024-2025|120000|n|3195923a97a8|4|suv|Maserati
Maserati GranCabrio Folgore|760|Elétrico|2024-2026|205000|n|119a813a42a9|2|conv|Maserati
Maserati MCPura Cielo|621|V.6 (2)T|2025-2026|270000|n|126a7132218a|3|spider|Maserati
Maserati GranTurismo Trofeo|590|V.6 (2)T|2024-2026|185000|n|136a92334299|4|coupe|Maserati
Maserati Levante Trofeo|580|V.8 (2)T|2021-2024|152000|n|318992319489|4|suv|Maserati
Maserati Ghibli Trofeo|580|V.8 (2)T|2021-2023|118000|n|117a92317389|5|sedan|Maserati
Maserati Quattroporte Trofeo|580|V.8 (2)T|2021-2024|158000|n|118a92317389|4|sedan|Maserati
Maserati GT2 Stradale|640|V.8 (2)T|2025-2026|340000|m|134a7131218a|3|super|Maserati
Maserati Levante Hybrid|330|2.0 T + elétrico|2021-2024|92000|n|419392379688|5|suv|Maserati
Maserati Ghibli Hybrid|330|2.0 T + elétrico|2021-2023|86000|n|129592387388|4|sedan|Maserati
Mazda CX-6e|258|Elétrico|2026-2026|40000|n|3483999a8695|8|suv|Mazda
Mazda 2 Signature Sedan|141|2.0|2020-2026|18000|n|167498986374|9|sedan|Mazda
Mazda RX-8|239|1.3|2003-2012|14000|m|165667864224|9|coupe|Mazda
Mazda RX-7|280|1.3 (2)T|1992-2002|55000|m|194946864228|8|coupe|Mazda
Mazda CX-80|323|2.5 + elétrico|2024-2026|58000|n|46849798a685|8|suvg|Mazda
Mazda CX-5 e-Skyactiv|187|2.5 + elétrico|2026-2026|38000|n|468398998685|9|suv|Mazda
Mazda 6e|258|Elétrico|2025-2026|42000|n|1484999a7395|7|sedan|Mazda
Mazda 2 Signature|141|2.0|2020-2026|18000|n|265598986374|9|hatch|Mazda
Mazda CX-30|250|2.5 T|2021-2026|32000|n|467498966675|9|suv|Mazda
Mazda CX-70|323|2.5 + elétrico|2025-2026|46000|n|468498988685|8|suv|Mazda
Mazda 3 Sedan|250|2.5 T|2021-2026|33000|n|167698967375|8|sedan|Mazda
Mazda MX-5 Sport Venture|184|2.0|2020-2026|34000|n|166787974275|8|conv|Mazda
Mazda CX-90|323|2.5 + elétrico|2024-2026|46000|n|46849898a685|8|suvg|Mazda
Mazda 3|250|2.5 T|2021-2026|34000|n|265698966375|9|hatch|Mazda
Mazda 6 Tourer Sport|250|2.5 T|2018-2024|40000|n|267598969575|8|wagon|Mazda
Mazda BT-50|190|3.0 Td|2021-2026|38000|n|775398967a75|9|pickup|Mazda
Mazda MX-30 EV|143|Elétrico|2021-2024|35000|n|3482999a8685|8|suv|Mazda
Mazda CX-50|250|2.5 T|2023-2026|38000|n|467498968685|9|suv|Mazda
Mazda CX-60|323|2.5 + elétrico|2022-2026|54000|n|468497988685|8|suv|Mazda
Mazda 6|250|2.5 T|2018-2024|32000|n|167698967375|8|sedan|Mazda
McLaren 750S Spider|750|V.8 (2)T|2024-2026|375000|n|146a7121218a|4|spider|McLaren
McLaren 788HS Spider|788|V.8 (2)T|2026-2026|430000|m|156a7121218a|3|spider|McLaren
McLaren 788HS|788|V.8 (2)T|2026-2026|390000|m|156a7121218a|4|super|McLaren
McLaren Artura|680|V.6 (2)T + elétrico|2022-2026|265000|n|146a7134218a|4|super|McLaren
McLaren 675LT|675|V.8 (2)T|2015-2017|290000|m|156a5131216a|4|super|McLaren
McLaren 675LT Spider|675|V.8|2016-2017|320000|m|156a5131216a|4|spider|McLaren
McLaren GTS|635|V.8 (2)T|2024-2025|225000|n|146a7131218a|4|super|McLaren
McLaren W1|1275|V.8 (2)T + elétrico|2026-2026|2300000|m|1a6a7121218a|2|hyper|McLaren
McLaren Artura Spider|680|V.6 (2)T + elétrico|2024-2026|295000|n|146a7134218a|4|spider|McLaren
McLaren P1|916|V.8 (2)T + elétrico|2013-2015|3300000|m|1a6a5122216a|1|hyper|McLaren
McLaren 750S|750|V.8 (2)T|2024-2026|340000|n|146a7121218a|4|super|McLaren
McLaren 620R|620|V.8 (2)T|2020-2021|330000|m|154a7131218a|4|super|McLaren
McLaren Senna|800|V.8 (2)T|2018-2020|1300000|m|1a4a7121218a|2|hyper|McLaren
McLaren Speedtail|1070|V.8 (2)T + elétrico|2020-2021|2400000|m|1a6a7121218a|2|hyper|McLaren
McLaren 765LT|765|V.8 (2)T|2020-2022|430000|m|154a7121218a|3|super|McLaren
McLaren 765LT Spider|765|V.8 (2)T|2021-2022|480000|m|154a7121218a|3|spider|McLaren
McLaren Elva|815|V.8 (2)T|2020-2022|1510000|m|1a6a7121218a|2|spider|McLaren
McLaren 600LT|600|V.8 (2)T|2018-2020|230000|m|156a7131217a|4|super|McLaren
McLaren 600LT Spider|600|V.8 (2)T|2019-2020|240000|m|156a7131217a|4|spider|McLaren
Mercedes-AMG GLC 63s|510|V.8 (2)T|2018-2022|62000|n|347992518769|7|suv|Mercedes-Benz
Mercedes-AMG CLE 646 Spezialanfertigung|646|V.8 (2)T|2026-2026|420000|m|166aa15132aa|4|coupe|Mercedes-Benz
Mercedes-AMG GT 63 SUV Electric|1153|Elétrico|2026-2026|200000|n|218aa15894a9|4|suv|Mercedes-Benz
Mercedes-Benz C 350|306|IN.6|2008-2014|9000|m|145652566337|8|sedan|Mercedes-Benz
Mercedes-AMG C 63s Estate|510|V.8 (2)T|2015-2021|52000|m|147a92529569|7|wagon|Mercedes-Benz
Mercedes-AMG C 63s|510|V.8 (2)T|2015-2021|50000|m|156a92527369|7|sedan|Mercedes-Benz
Mercedes-Benz GLE 450d|367|IN.6 Td|2023-2026|78000|n|4484a2558698|6|suv|Mercedes-Benz
Mercedes-AMG GLC 63s Coupe|510|V.8 (2)T|2018-2022|72000|n|347992517579|6|suvc|Mercedes-Benz
Mercedes-AMG C 53 Electric|680|Elétrico|2026-2026|88000|n|127aa25a73a9|5|sedan|Mercedes-Benz
Mercedes-Benz C 400e Estate|395|2.0 T + elétrico|2026-2026|68000|n|2485a2589598|6|wagon|Mercedes-Benz
Mercedes-Maybach GLS 680|626|V.8 (2)T + elétrico|2024-2026|185000|n|43a5a251a7aa|5|suvg|Mercedes-Benz
Mercedes-Benz C 400 Electric|483|Elétrico|2026-2026|62000|n|1286a35a73a8|5|sedan|Mercedes-Benz
Mercedes-Benz GLA 350 Electric|349|Elétrico|2026-2026|50000|n|3284a45a86a8|6|suv|Mercedes-Benz
Mercedes-Benz C 400e|395|2.0 T + elétrico|2026-2026|62000|n|1486a2587398|6|sedan|Mercedes-Benz
Mercedes-AMG CLA 45|680|Elétrico|2026-2026|70000|n|127aa35a73a9|5|sedan|Mercedes-Benz
Mercedes-AMG CLA 45 Shooting Brake|680|Elétrico|2026-2026|74000|n|127aa35a95a9|5|wagon|Mercedes-Benz
Mercedes-AMG GLE 63s Coupe|612|V.8 (2)T + elétrico|2021-2026|132000|n|3379a2527599|5|suvc|Mercedes-Benz
Mercedes-AMG GLS 63|612|V.8 (2)T + elétrico|2021-2026|150000|n|3389a252a499|5|suvg|Mercedes-Benz
Mercedes-AMG GT 63 Electric|1153|Elétrico|2026-2026|190000|n|119aa25874a9|4|fast|Mercedes-Benz
Mercedes-AMG CLK 55|500|V.8|2003-2005|14000|m|154a62424229|8|coupe|Mercedes-Benz
Mercedes-AMG R 63|510|V.8|2007-2007|32000|m|24686241a629|7|van|Mercedes-Benz
Mercedes-AMG GLE 53|585|IN.6 T + elétrico|2024-2026|97000|n|3388a25597a9|7|suv|Mercedes-Benz
Mercedes-Benz EQS 580|523|Elétrico|2022-2026|124000|n|11a6a35a83a8|4|sedan|Mercedes-Benz
Mercedes-Benz SL 600 V12|394|V.12|2002-2006|18000|m|146852434227|6|conv|Mercedes-Benz
Mercedes-Benz VLE 400|409|Elétrico|2026-2026|88000|n|22a4a35aa6a8|4|van|Mercedes-Benz
Mercedes-Benz GLE 580 Coupe|530|V.8 (2)T + elétrico|2024-2026|108000|n|4387a25275a8|5|suvc|Mercedes-Benz
Mercedes-Benz GLE 580|530|V.8 (2)T + elétrico|2024-2026|104000|n|4386a25297a8|6|suv|Mercedes-Benz
Mercedes-Benz GLS 580|530|V.8 (2)T + elétrico|2024-2026|121000|n|43a6a252a7a8|5|suvg|Mercedes-Benz
Mercedes-Maybach S 680 (2026)|603|V.12|2021-2026|244000|n|13a5a151839a|4|sedan|Mercedes-Benz
Mercedes-AMG GLC 53|449|IN.6 (2)T + elétrico|2025-2026|73000|n|3478a2548799|7|suv|Mercedes-Benz
Mercedes-AMG GLC 63s E-Performance Coupe|680|2.0 T + elétrico|2024-2026|93000|n|3389a25475a9|6|suvc|Mercedes-Benz
Mercedes-AMG GLC 53 Coupe|449|IN.6 (2)T + elétrico|2025-2026|78000|n|3478a2547599|6|suvc|Mercedes-Benz
Mercedes-Benz Unimog 4030|300|IN.6 Td|2020-2026|190000|n|a564a2557a99|5|jeep|Mercedes-Benz
Mercedes-AMG PureSpeed|585|V.8 (2)T|2025-2026|1300000|m|1a5a8151218a|2|spider|Mercedes-Benz
Mercedes-Benz GLB 350|354|Elétrico|2026-2026|58000|n|3284a45a86a8|6|suv|Mercedes-Benz
Mercedes-Benz GLC 400 EV|483|Elétrico|2026-2026|62000|n|3285a35a87a8|6|suv|Mercedes-Benz
Mercedes-AMG GT 63 E-Performance|816|V.8 (2)T + elétrico|2025-2026|205000|n|156aa14332a9|5|coupe|Mercedes-Benz
Mercedes-AMG McLaren SLR 722 Edition|650|V.8 SC|2007-2009|780000|m|1a5a6151324a|3|coupe|Mercedes-Benz
Mercedes-AMG CLS 63|585|V.8 (2)T|2012-2018|42000|m|147a72517449|7|fast|Mercedes-Benz
Mercedes-Benz CLA 350|354|Elétrico|2026-2026|52000|n|1285a45a73a8|5|sedan|Mercedes-Benz
Mercedes-Benz CLA 350 Shooting Brake|354|Elétrico|2026-2026|55000|n|2285a45a95a8|5|wagon|Mercedes-Benz
Mercedes-AMG C 63 Black Series|510|V.8|2011-2013|140000|m|194a72524259|5|coupe|Mercedes-Benz
Mercedes-AMG SLS Black Series|631|V.8|2013-2015|750000|m|1a4a7151326a|3|coupe|Mercedes-Benz
Mercedes-AMG SLK 55 Black Series|400|V.8|2006-2008|80000|m|194a62434239|6|coupe|Mercedes-Benz
Mercedes-AMG G 63 6X6|544|V.8 (2)T|2013-2015|900000|m|aa557151786a|3|jeep|Mercedes-Benz
Mercedes-AMG SL 65 Black Series|670|V.12 (2)T|2008-2009|420000|m|194a6151324a|4|coupe|Mercedes-Benz
Mercedes-AMG McLaren SLR 722 Roadster|650|V.8 SC|2008-2009|680000|m|1a4a4151214a|3|spider|Mercedes-Benz
Mercedes-AMG SL 63s E-Performance|816|V.8 (2)T + elétrico|2024-2026|190000|n|148a924342a9|5|conv|Mercedes-Benz
Mercedes-AMG ONE|1063|1.6 T + elétrico|2022-2024|3000000|m|1a5a8142218a|2|hyper|Mercedes-Benz
Mercedes-AMG S 63 E-Performance|802|V.8 (2)T + elétrico|2024-2026|190000|n|138aa24373a9|5|sedan|Mercedes-Benz
Mercedes-AMG S 65 Cabriolet|621|V.12 (2)T|2017-2020|120000|m|147a92514279|5|conv|Mercedes-Benz
Mercedes-AMG S 65 Coupe|621|V.12 (2)T|2015-2020|95000|m|155a92513279|6|coupe|Mercedes-Benz
Mercedes-AMG GT 63 Pro|612|V.8 (2)T|2025-2026|205000|n|156aa15132a9|5|coupe|Mercedes-Benz
Mercedes-AMG GT-C Roadster|557|V.8 (2)T|2017-2021|98000|m|147a92524279|6|conv|Mercedes-Benz
Mercedes-AMG GT Black Series|730|V.8 (2)T|2021-2022|430000|m|194aa14132aa|4|coupe|Mercedes-Benz
Mercedes-AMG GT 63s E-Performance|843|V.8 (2)T + elétrico|2023-2025|200000|n|139aa14374a9|5|fast|Mercedes-Benz
Mercedes-AMG GT 63s|639|V.8 (2)T|2019-2024|150000|n|139aa2517499|5|fast|Mercedes-Benz
Mercedes-AMG GT 63|585|V.8 (2)T|2024-2026|184000|n|156aa25142a9|5|coupe|Mercedes-Benz
Mercedes-AMG GLC 63s E-Performance|680|2.0 T + elétrico|2024-2026|87000|n|347aa2548799|7|suv|Mercedes-Benz
Mercedes-AMG GLE 63s|612|V.8 (2)T + elétrico|2021-2026|128000|n|3379a2529499|5|suv|Mercedes-Benz
Mercedes-AMG GLE 53 Coupe|429|IN.6 T + elétrico|2021-2026|92000|n|3378a2557599|6|suvc|Mercedes-Benz
Mercedes-AMG GT 53|429|IN.6 T + elétrico|2020-2025|113000|n|1389a2557499|6|fast|Mercedes-Benz
Mercedes-AMG GLC 43 Coupe|402|2.0 T + elétrico|2023-2026|72000|n|3478a2557599|6|suvc|Mercedes-Benz
Mercedes-AMG GLC 43|402|2.0 T + elétrico|2023-2026|65000|n|3478a2558799|7|suv|Mercedes-Benz
Mercedes-AMG GLB 35|306|2.0 T|2020-2026|58000|n|3477a2558689|7|suv|Mercedes-Benz
Mercedes-AMG GLA 45s|422|2.0 T|2021-2025|66000|n|3478a2548789|7|suv|Mercedes-Benz
Mercedes-AMG GLA 35|306|2.0 T|2021-2026|57000|n|3477a2558689|7|suv|Mercedes-Benz
Mercedes-AMG EQE 53|678|Elétrico|2023-2025|108000|n|118aa25a73a9|5|sedan|Mercedes-Benz
Mercedes-AMG EQE 53 SUV|678|Elétrico|2023-2025|112000|n|2189a25a97a9|6|suv|Mercedes-Benz
Mercedes-AMG EQS 53|751|Elétrico|2022-2025|149000|n|118aa25a83a9|4|sedan|Mercedes-Benz
Mercedes-AMG G 63|585|V.8 (2)T|2019-2026|199000|n|a557a2517899|5|jeep|Mercedes-Benz
Mercedes-AMG E 53 Coupe|429|IN.6 T + elétrico|2019-2023|76000|n|155aa2554299|6|coupe|Mercedes-Benz
Mercedes-AMG E 53 E-Performance|612|IN.6 T + elétrico|2024-2026|91000|n|137aa2567399|6|sedan|Mercedes-Benz
Mercedes-AMG E 63s|604|V.8 (2)T|2018-2023|112000|n|137a92517389|6|sedan|Mercedes-Benz
Mercedes-AMG E 63s Wagon|604|V.8 (2)T|2018-2023|118000|n|147a92519589|6|wagon|Mercedes-Benz
Mercedes-AMG E 53 E-Performance Estate|612|IN.6 T + elétrico|2024-2026|93000|n|148aa25695a9|6|wagon|Mercedes-Benz
Mercedes-AMG CLA 45s Shooting Brake|422|2.0 T|2020-2025|66000|n|1479a2549589|6|wagon|Mercedes-Benz
Mercedes-AMG CLE 53|449|IN.6 (2)T + elétrico|2024-2026|76000|n|155aa2554299|6|coupe|Mercedes-Benz
Mercedes-AMG CLS 53|429|IN.6 T + elétrico|2019-2023|84000|n|1489a2557499|6|fast|Mercedes-Benz
Mercedes-AMG E 53 Cabriolet|429|IN.6 T + elétrico|2019-2023|83000|n|147a92554299|6|conv|Mercedes-Benz
Mercedes-AMG C 63s E-Performance|680|2.0 T + elétrico|2023-2025|88000|n|157aa2557399|6|sedan|Mercedes-Benz
Mercedes-AMG CLA 45s|422|2.0 T|2020-2025|64000|n|1579a2547389|6|sedan|Mercedes-Benz
Mercedes-AMG C-63s Coupe|510|V.8 (2)T|2016-2023|56000|m|155a92524269|7|coupe|Mercedes-Benz
Mercedes-AMG C-63s Cabriolet|510|V.8 (2)T|2017-2023|60000|m|147a92524269|6|conv|Mercedes-Benz
Mercedes-AMG C 63s Estate E-Performance|680|2.0 T + elétrico|2023-2025|92000|n|148aa25595a9|6|wagon|Mercedes-Benz
Mercedes-AMG C 43 Estate|402|2.0 T + elétrico|2022-2026|66000|n|1479a2569599|6|wagon|Mercedes-Benz
Mercedes-AMG C 43|402|2.0 T + elétrico|2022-2026|64000|n|1579a2567399|6|sedan|Mercedes-Benz
Mercedes-AMG A 35 Sedan|306|2.0 T|2019-2026|51000|n|1578a2567389|7|sedan|Mercedes-Benz
Mercedes-AMG A 35|306|2.0 T|2019-2026|48000|n|1549a2566389|7|hatch|Mercedes-Benz
Mercedes-AMG A 45s|422|2.0 T|2020-2026|66000|n|155aa2546389|7|hatch|Mercedes-Benz
Mercedes-Benz EQG 580|588|Elétrico|2024-2026|163000|n|a365a25a78a9|4|jeep|Mercedes-Benz
Mercedes-Benz G 500|449|IN.6 (2)T|2024-2026|154000|n|a564a25278a9|5|jeep|Mercedes-Benz
Mercedes-Benz E 450 All Terrain|375|IN.6 T + elétrico|2024-2026|78000|n|4485a2589598|6|wagon|Mercedes-Benz
Mercedes-Benz E 450 Exclusive|375|IN.6 T + elétrico|2024-2026|69000|n|1485a2587398|6|sedan|Mercedes-Benz
Mercedes-Maybach EQS 680|649|Elétrico|2024-2025|180000|n|31a5a25a97aa|4|suv|Mercedes-Benz
Mercedes-Benz EQV|204|Elétrico|2020-2025|72000|n|2293a35aa698|5|van|Mercedes-Benz
Mercedes-Benz EQA 350|292|Elétrico|2022-2025|54000|n|3283a45a8698|6|suv|Mercedes-Benz
Mercedes-Benz EQB 350|292|Elétrico|2022-2025|58000|n|3283a45a8698|6|suv|Mercedes-Benz
Mercedes-Benz EQS 580 SUV|536|Elétrico|2023-2025|106000|n|31a5a35a97a8|5|suv|Mercedes-Benz
Mercedes-Benz GLA 250e|215|1.3 T + elétrico|2020-2026|46000|n|4483a3598688|7|suv|Mercedes-Benz
Mercedes-Benz GLC 400e Coupe|381|2.0 T + elétrico|2023-2026|62000|n|4484a2577598|6|suvc|Mercedes-Benz
Mercedes-Benz EQE 500 SUV|536|Elétrico|2023-2025|92000|n|3195a35a97a8|5|suv|Mercedes-Benz
Mercedes-Benz GLC 400e|381|2.0 T + elétrico|2023-2026|59000|n|4484a2578698|7|suv|Mercedes-Benz
Mercedes-Benz CLE 450|381|IN.6 T|2024-2026|69000|n|1468a2554298|6|coupe|Mercedes-Benz
Mercedes-Benz CLE 450 Cabriolet|381|IN.6 T|2024-2026|79000|n|148892554298|6|conv|Mercedes-Benz
Mercedes-Benz CLS 450|362|IN.6 T + elétrico|2019-2023|76000|n|1496a2567498|6|fast|Mercedes-Benz
Mercedes-Benz EQE 500|408|Elétrico|2023-2025|88000|n|1295a35a73a8|4|sedan|Mercedes-Benz
Mercedes-Benz E 450 Coupe|362|IN.6 T|2018-2023|68000|n|146892554278|6|coupe|Mercedes-Benz
Mercedes-Benz B 250e|215|1.3 T + elétrico|2020-2026|44000|n|2493a3598588|6|van|Mercedes-Benz
Mercedes-Benz E 450 Cabriolet|362|IN.6 T|2018-2023|76000|n|148792554278|6|conv|Mercedes-Benz
Mercedes-Benz E 450 Estate|375|IN.6 T + elétrico|2024-2026|72000|n|2485a2589598|6|wagon|Mercedes-Benz
Mercedes-Benz E 450|375|IN.6 T + elétrico|2024-2026|69000|n|1485a2587398|6|sedan|Mercedes-Benz
Mercedes-Benz C 300e All Terrain|310|2.0 T + elétrico|2022-2026|60000|n|4485a2589598|6|wagon|Mercedes-Benz
Mercedes-Benz A 250e|215|1.3 T + elétrico|2020-2026|42000|n|2465a35a6387|7|hatch|Mercedes-Benz
Mercedes-Benz A 250e Sedan|215|1.3 T + elétrico|2020-2026|43000|n|1484a35a7387|6|sedan|Mercedes-Benz
Mini Clubman S Final Edition|174|2.0 T|2023-2024|34000|n|297495679576|7|wagon|Mini
Mini JCW Convertible|231|2.0 T|2025-2026|43000|n|156884674287|7|conv|Mini
Mini JCW Aceman|258|Elétrico|2025-2026|44000|n|2376956a8697|7|suv|Mini
Mini Cooper Se|184|Elétrico|2024-2026|33000|n|2364866a4296|6|mini|Mini
Mini Cooper S Convertible|204|2.0 T|2025-2026|37000|n|157685674286|6|conv|Mini
Mini JCW Electric|258|Elétrico|2025-2026|41000|n|2358856a4297|6|mini|Mini
Mini JCW Clubman|306|2.0 T|2020-2024|42000|n|156894669577|7|wagon|Mini
Mini Aceman Se|218|Elétrico|2025-2026|38000|n|3383966a8696|7|suv|Mini
Mini JCW|231|2.0 T|2025-2026|39000|n|254984674286|8|mini|Mini
Mini JCW Countryman|312|2.0 T|2024-2026|47000|n|356794658688|8|suv|Mini
Mini Cooper S|204|2.0 T|2024-2026|33000|n|255685674286|7|mini|Mini
Mini Cooper Se Convertible|181|Elétrico|2023-2023|60000|m|1385856a4286|5|conv|Mini
Mini Countryman Se|313|Elétrico|2024-2026|46000|n|3384966a8696|6|suv|Mini
Mitsubishi Pajero Sport Legend|190|2.4 Td|2020-2026|40000|n|957497878674|8|suv|Mitsubishi
Mitsubishi Lancer Ralliart|235|2.0 T|2009-2015|10000|m|156557876333|9|sedan|Mitsubishi
Mitsubishi Pajero|200|2.4 Td|2008-2014|16000|m|655456876633|9|suv|Mitsubishi
Mitsubishi 3000GT VR4|300|V.6 (2)T|1991-1999|22000|m|195746764213|8|coupe|Mitsubishi
Mitsubishi Eclipse GT|265|V.6|2006-2011|7000|m|155766864212|9|coupe|Mitsubishi
Mitsubishi Outlander GT|230|V.6|2014-2020|12000|m|456476866653|9|suv|Mitsubishi
Mitsubishi Lancer Spotback Ralliart|235|2.0 T|2009-2014|10000|m|253656876333|9|hatch|Mitsubishi
Mitsubishi Triton Sport|201|2.4 Td|2024-2026|44000|n|765397867a84|8|pickup|Mitsubishi
Mitsubishi Lancer Evolution MR|291|2.0 T|2006-2007|34000|m|165865767325|8|sedan|Mitsubishi
Mitsubishi Eclipse GT Spyder|265|V.6|2007-2011|9000|m|155656864212|8|conv|Mitsubishi
Mitsubishi Outlander PHEV|248|2.4 + elétrico|2022-2026|44000|n|458397888684|8|suv|Mitsubishi
Mitsubishi Eclipse Cross PHEV|248|2.4 + elétrico|2021-2026|40000|n|458397888674|8|suv|Mitsubishi
Mitsubishi Lancer Evolution Final Edition|307|2.0 T|2015-2016|42000|m|196876867345|8|sedan|Mitsubishi
Mitsubishi Pajero Full Legend Edition|200|3.2 Td|2019-2021|26000|m|957487876663|8|suv|Mitsubishi
NIO EC6|544|Elétrico|2021-2026|52000|n|3185986a7595|5|suvc|NIO
NIO ES6|544|Elétrico|2019-2026|49000|n|3185986a8795|6|suv|NIO
NIO Firefly|141|Elétrico|2025-2026|17000|n|2154686a4294|6|mini|NIO
NIO Onvo L60|462|Elétrico|2024-2026|29000|n|3175986a6795|6|suv|NIO
NIO ET7|653|Elétrico|2022-2026|60000|n|1187976a73a5|5|sedan|NIO
NIO ET5 Touring|490|Elétrico|2023-2026|46000|n|2186986a95a5|5|wagon|NIO
NIO Onvo L90|589|Elétrico|2025-2026|38000|n|3185986aa7a5|6|suvg|NIO
NIO ES9|697|Elétrico|2026-2026|82000|n|3186976aa7a5|5|suvg|NIO
NIO ET9|707|Elétrico|2025-2026|110000|n|1197976a73a6|4|sedan|NIO
NIO EC7|653|Elétrico|2023-2026|64000|n|3186976a75a5|5|suvc|NIO
NIO ET5|490|Elétrico|2022-2026|42000|n|1186986a73a5|5|sedan|NIO
NIO ES8 Prime|653|Elétrico|2025-2026|58000|n|3186986aa7a5|5|suvg|NIO
NIO ES7|653|Elétrico|2022-2026|62000|n|3186976a87a5|5|suv|NIO
Nissan Skyline Nismo|420|V.6 (2)T|2023-2024|58000|m|197995647387|7|sedan|Nissan
Nissan Frontier Pro PHEV|410|1.5 T + elétrico|2025-2026|34000|n|766497667885|8|pickup|Nissan
Nissan Silvia S15|250|2.0 T|1999-2002|38000|m|194845564226|8|coupe|Nissan
Nissan 370Z Nismo|368|V.6 (2)T|2013-2020|34000|m|165a76654245|8|coupe|Nissan
Nissan Z Performance|400|V.6 (2)T|2023-2026|53000|n|156896654285|7|coupe|Nissan
Nissan Ariya|394|Elétrico|2022-2025|42000|n|3384986a8685|7|suv|Nissan
Nissan Rogue e-Power|225|1.5 T + elétrico|2026-2026|38000|n|458397698685|8|suv|Nissan
Nissan Skyline GT-R R34 V-Spec II Nür|330|IN.6 (2)T|2002-2002|480000|m|19594255423a|4|coupe|Nissan
Nissan X-Trail e-Power|210|1.5 T + elétrico|2022-2026|40000|n|758397698685|8|suv|Nissan
Nissan Sentra SR|150|2.0|2020-2026|25000|n|157477677374|7|sedan|Nissan
Nissan N7|272|Elétrico|2025-2026|19000|n|1374786a6384|7|sedan|Nissan
Nissan Maxima Platinum 40th Anniversary|300|V.6|2021-2023|28000|m|157696667374|7|sedan|Nissan
Nissan Pathfinder Platinum|284|V.6|2022-2026|54000|n|458596658685|7|suv|Nissan
Nissan N6|208|1.5 + elétrico|2025-2026|15000|n|1574776a6374|8|sedan|Nissan
Nissan 350Z Nismo|350|V.6|2007-2008|17000|m|164a65554226|8|coupe|Nissan
Nissan Elgrand|210|1.5 T + elétrico|2026-2026|45000|n|25939769a685|7|van|Nissan
Nissan Armada Nismo|460|V.6 (2)T|2025-2026|82000|n|35789563a797|7|suvg|Nissan
Nissan Leaf|217|Elétrico|2026-2026|32000|n|3383986a7595|6|suvc|Nissan
Nissan Micra EV|152|Elétrico|2026-2026|30000|n|2354886a4295|6|mini|Nissan
Nissan Murano Platinum|241|2.0 T|2025-2026|48000|n|458497668685|7|suv|Nissan
Nissan Qashqai e-Power|210|1.5 T + elétrico|2022-2026|38000|n|458397698685|8|suv|Nissan
Nissan Frontier PRO-4X|310|V.6|2022-2026|42000|n|a65496647a85|8|pickup|Nissan
Nissan Kicks SR|141|2.0|2024-2026|28000|n|457397676684|8|suv|Nissan
Nissan Armada Platinum Reserve|425|V.6 (2)T|2024-2026|78000|n|45869564a795|7|suvg|Nissan
Nissan Rogue Platinum|201|1.5 T|2021-2026|38000|n|457497668675|8|suv|Nissan
Nissan GT-R Nismo T-Spec|565|V.6 (2)T|2024-2024|260000|m|165a73632188|5|super|Nissan
Nissan Sakura e-Power|63|Elétrico|2022-2026|18000|n|2352686a4284|7|mini|Nissan
Nissan Ariya Nismo|435|Elétrico|2023-2025|58000|n|2378976a8797|7|suv|Nissan
Nissan Z Nismo|420|V.6 (2)T|2024-2026|67000|n|165a95644287|7|coupe|Nissan
Nissan X-Terra Platinum|190|2.3 (2)Td|2018-2024|42000|n|457497678675|8|suv|Nissan
Nissan Note Aura e-Power|134|1.6 + elétrico|2020-2026|24000|n|2554776a6374|8|hatch|Nissan
Nissan Titan Platinum Reserve|400|V.8|2020-2024|62000|n|766595617a85|7|pickup|Nissan
Nissan Titan XD Platinum Reserve|400|V.8|2020-2024|64000|n|766595617a85|7|pickup|Nissan
Nissan GT-R Nismo|600|V.6 (2)T|2020-2024|215000|m|165a74622188|5|super|Nissan
Nissan GT-R50|710|V.6 (2)T|2021-2022|1200000|m|1a5a7251218a|2|hyper|Nissan
Nissan Frontier Platinum|190|2.3 (2)Td|2022-2026|44000|n|765397667a85|8|pickup|Nissan
Nissan Juke Hybrid|143|1.6 + elétrico|2022-2026|32000|n|4582976a6685|8|suv|Nissan
Nissan Altima SR VC-Turbo|248|2.0 T|2019-2026|36000|n|157697667375|7|sedan|Nissan
Noble M500|550|V.6 (2)T|2010-2020|200000|m|175a51432159|5|super|Noble
Opel Corsa e|156|Elétrico|2020-2026|34000|n|2264986a6384|6|hatch|Opel
Opel Astra e Sports Tourer|156|Elétrico|2023-2026|42000|n|2283986a9594|5|wagon|Opel
Opel Grandland Plug-in Hybrid|195|1.6 T + elétrico|2019-2024|44000|n|448397698674|7|suv|Opel
Opel Astra GSe Sports Tourer|225|1.6 T + elétrico|2023-2026|48000|n|147796699586|7|wagon|Opel
Opel Mokka GSe|280|Elétrico|2026-2026|46000|n|2276976a8696|7|suv|Opel
Opel Astra e|156|Elétrico|2023-2026|40000|n|2264986a6394|6|hatch|Opel
Opel Grandland GSe|300|1.6 T + elétrico|2025-2026|50000|n|347796688686|8|suv|Opel
Opel Combo e|156|Elétrico|2021-2026|36000|n|2263986a9883|6|furg|Opel
Opel Corsa GSe|281|Elétrico|2026-2026|44000|n|1258976a6395|7|hatch|Opel
Opel Astra GSe|225|1.6 T + elétrico|2023-2026|45000|n|155896696385|8|hatch|Opel
Pagani Huayra Codalunga|840|V.12 (2)T|2022-2023|8000000|m|1a6a7151218a|2|hyper|Pagani
Pagani Huayra Epitome|864|V.12 (2)T|2024-2025|4000000|m|1a6a7151218a|2|hyper|Pagani
Pagani Huayra BC Roadster|791|V.12 (2)T|2019-2021|4500000|m|1a6a7151218a|2|spider|Pagani
Pagani Zonda Cinque|678|V.12|2009-2010|10500000|m|1a5a4161214a|2|hyper|Pagani
Pagani Imola|827|V.12 (2)T|2020-2020|6500000|m|1a6a7151218a|2|hyper|Pagani
Pagani Huayra R|900|V.12|2021-2023|4200000|m|1a5a7151218a|2|hyper|Pagani
Pagani Utopia|864|V.12 (2)T|2023-2026|3100000|m|1a6a7151218a|2|hyper|Pagani
Pagani Utopia Roadster|864|V.12 (2)T|2025-2026|3600000|m|1a6a7151218a|2|spider|Pagani
Pagani Zonda Cinque Roadster|678|V.12|2009-2010|11000000|m|1a5a4161214a|2|spider|Pagani
Pagani Huayra BC|791|V.12 (2)T|2016-2018|4200000|m|1a6a7151218a|2|hyper|Pagani
Subaru Getaway|420|Elétrico|2026-2026|60000|n|5584a78a8795|7|suv|Subaru
Subaru Trailseeker EV|375|Elétrico|2026-2026|42000|n|6584a88a8695|8|suv|Subaru
Subaru Outback Touring XT|260|2.4 T|2020-2025|42000|n|6774a7858675|9|suv|Subaru
Subaru Impreza RS|185|2.5|2024-2026|29000|n|2755a7876385|9|hatch|Subaru
Subaru Impreza STi R205|320|2.0 T|2019-2020|95000|m|187895867377|8|sedan|Subaru
Subaru WRX STi S209|341|2.5 T|2019-2020|72000|m|187995857377|8|sedan|Subaru
Subaru Uncharted|344|Elétrico|2026-2026|36000|n|5584a88a8695|8|suv|Subaru
Subaru Solterra EV|338|Elétrico|2023-2026|40000|n|5584a88a8695|8|suv|Subaru
Subaru Forester Hybrid|194|2.5 + elétrico|2025-2026|37000|n|6783a7898685|9|suv|Subaru
Subaru WRX S4 STi|275|2.4 T|2021-2026|34000|n|1868a6867375|9|sedan|Subaru
Subaru BRZ tS|228|2.4|2024-2026|36000|n|1858a6874285|9|coupe|Subaru
Subaru Levorg STi|275|2.4 T|2021-2026|36000|n|5768a6869575|9|wagon|Subaru
Subaru Ascent Touring|260|2.4 T|2023-2026|48000|n|6784a785a685|9|suvg|Subaru
Subaru Legacy Touring XT|260|2.4 T|2020-2025|39000|n|1776a7867375|8|sedan|Subaru
Subaru Crosstrek|158|2.0 + elétrico|2026-2026|37000|n|6783a7898685|9|suv|Subaru
Volkswagen ID.3 GTi|326|Elétrico|2026-2026|52000|n|1458966a6397|7|hatch|Volkswagen
Volkswagen Atlas Cross Sport R-Line|282|2.0 T|2020-2026|49000|n|468596658675|8|suv|Volkswagen
Volkswagen T-Roc R|333|2.0 T|2022-2026|50000|n|366795658687|8|suv|Volkswagen
Volkswagen ID.Tiguan|299|Elétrico|2026-2026|46000|n|3483976a8695|7|suv|Volkswagen
Volkswagen ID.Cross|211|Elétrico|2026-2026|31000|n|3473976a6695|7|suv|Volkswagen
Volkswagen Touareg W12|450|W.12|2005-2010|12000|m|465563526724|9|suv|Volkswagen
Volkswagen Amarok V6 Extreme|258|V.6 Td|2023-2026|62000|n|776495657a85|8|pickup|Volkswagen
Volkswagen T-Roc R-Line|204|2.0 T + elétrico|2026-2026|42000|n|468396698685|8|suv|Volkswagen
Volkswagen Atlas R-Line|282|2.0 T|2021-2026|51000|n|46859565a675|8|suvg|Volkswagen
Volkswagen ID.3 Neo|231|Elétrico|2026-2026|38000|n|2464976a6395|7|hatch|Volkswagen
Volkswagen Golf GTi 50|325|2.0|2026-2026|54000|n|175995666387|8|hatch|Volkswagen
Volkswagen Golf R32|250|V.6|2004-2008|20000|m|264664566324|9|hatch|Volkswagen
Volkswagen Taos|174|1.4 T|2021-2026|28000|n|467396666674|8|suv|Volkswagen
Volkswagen Scirocco R|280|2.0 T|2010-2017|18000|m|175975664235|9|coupe|Volkswagen
Volkswagen Tayron|279|1.5 T + elétrico|2025-2026|49000|n|468396688685|8|suv|Volkswagen
Volkswagen ID.3 GTX|326|Elétrico|2024-2026|50000|n|2465976a6395|7|hatch|Volkswagen
Volkswagen Jetta|158|1.5 T|2025-2026|25000|n|167496677384|8|sedan|Volkswagen
Volkswagen Golf 8 GTi Clubsport|300|2.0 T|2021-2026|41000|n|174995666376|9|hatch|Volkswagen
Volkswagen Jetta GLI|231|2.0 T|2022-2026|34000|n|167596677385|8|sedan|Volkswagen
Volkswagen Passat|218|1.4 T + elétrico|2020-2023|42000|n|1684966a7375|7|sedan|Volkswagen
Volkswagen ID.7 Tourer|295|Elétrico|2024-2026|62000|n|2484966a9595|6|wagon|Volkswagen
Volkswagen Arteon R-Line|218|1.4 T + elétrico|2020-2024|52000|n|1694956a7475|7|fast|Volkswagen
Volkswagen Arteon R|320|2.0 T|2021-2024|58000|n|168895667487|8|fast|Volkswagen
Volkswagen ID.7 GTX Tourer|340|Elétrico|2024-2026|68000|n|2485966a9595|6|wagon|Volkswagen
Volkswagen Arteon R Shooting Brake|320|2.0 T|2021-2024|60000|n|167895669587|8|wagon|Volkswagen
Volkswagen Up! GTi|114|1.0 T|2018-2023|19000|n|263785684265|9|mini|Volkswagen
Volkswagen Arteon R-Line Shooting Brake|218|1.4 T + elétrico|2021-2024|54000|n|2684956a9585|7|wagon|Volkswagen
Volkswagen Multivan|218|1.4 T + elétrico|2022-2026|66000|n|26939569a685|7|van|Volkswagen
Volkswagen T-Roc R-Line Cabriolet|187|2.0 T|2020-2025|46000|n|167686674275|6|conv|Volkswagen
Volkswagen Taigo Black Style|150|1.5 T|2022-2026|30000|n|467396677585|8|suvc|Volkswagen
Volkswagen Touareg R-Line|340|V.6 T|2018-2025|72000|n|468595658685|7|suv|Volkswagen
Volkswagen T-Cross R-Line|150|1.4 T|2019-2026|28000|n|467396676674|8|suv|Volkswagen
Volkswagen Tiguan R-Line eHybrid|272|1.5 T + elétrico|2024-2026|50000|n|468395688685|8|suv|Volkswagen
Volkswagen Golf 8 GTE|272|1.5 T + elétrico|2020-2026|46000|n|266596696375|8|hatch|Volkswagen
Volkswagen Golf 8 Alltrack|197|2.0 Td|2021-2026|46000|n|467496689575|7|wagon|Volkswagen
Volkswagen Passat Variant|279|1.5 T + elétrico|2024-2026|52000|n|268595699585|7|wagon|Volkswagen
Volkswagen Tavendor|300|V.6 T|2021-2026|46000|n|467595657575|7|suvc|Volkswagen
Volkswagen Talagon|300|V.6 T|2021-2026|48000|n|46859565a675|8|suvg|Volkswagen
Volkswagen Touareg R eHybrid|462|V.6 T + elétrico|2021-2025|92000|n|358894669787|8|suv|Volkswagen
Volkswagen ID.7|295|Elétrico|2024-2026|62000|n|1494966a7495|6|fast|Volkswagen
Volkswagen Lamando L|150|1.4 T|2022-2026|22000|n|167496677384|8|sedan|Volkswagen
Volkswagen ID.6 X|295|Elétrico|2021-2025|34000|n|3483976a8685|7|suv|Volkswagen
Volkswagen Tiguan R|320|2.0 T|2021-2024|60000|n|367795658687|8|suv|Volkswagen
Volkswagen Tiguan Allspace R-Line|245|2.0 T|2018-2024|46000|n|467496668675|8|suv|Volkswagen
Volkswagen Tiguan X|245|2.0 T|2021-2026|36000|n|467496667575|7|suvc|Volkswagen
Volkswagen ID.4 GTX|295|Elétrico|2021-2026|54000|n|3483976a8685|7|suv|Volkswagen
Volkswagen ID.4|201|Elétrico|2021-2026|46000|n|3483976a8685|7|suv|Volkswagen
Volkswagen ID.5 GTX|295|Elétrico|2022-2026|56000|n|3483976a7595|6|suvc|Volkswagen
Volkswagen Beetle Final Edition Cabrio|197|2.0 T|2019-2019|28000|m|197686674264|7|conv|Volkswagen
Volkswagen ID.5|201|Elétrico|2022-2026|48000|n|3483976a7595|6|suvc|Volkswagen
Volkswagen Beetle Final Edition|197|2.0 T|2019-2019|25000|m|295586676364|9|hatch|Volkswagen
Rivian R1T|835|Elétrico|2022-2026|92000|n|9376955879a8|5|pickup|Rivian
Rivian R1S|835|Elétrico|2022-2026|98000|n|51969558a7a8|5|suvg|Rivian
Rolls-Royce Wraith Black Badge|593|V.12 (2)T|2016-2022|220000|m|17a58171427a|5|coupe|Rolls-Royce
Rolls-Royce Ghost Series II|563|V.12 (2)T|2025-2026|360000|n|15a5917273aa|5|sedan|Rolls-Royce
Rolls-Royce Phantom Series II|563|V.12 (2)T|2023-2026|540000|n|15a4917283aa|5|sedan|Rolls-Royce
Rolls-Royce Phantom|563|V.12 (2)T|2018-2022|460000|n|15a48172838a|5|sedan|Rolls-Royce
Rolls-Royce Cullinan Black Badge|600|V.12 (2)T|2020-2026|470000|n|45a49171979a|5|suvg|Rolls-Royce
Rolls-Royce Ghost Black Badge|600|V.12 (2)T|2022-2026|420000|n|15a5917173aa|5|sedan|Rolls-Royce
Rolls-Royce Spectre Black Badge Series II|670|Elétrico|2025-2026|500000|n|14a5917a32aa|4|coupe|Rolls-Royce
Rolls-Royce Spectre Series II|585|Elétrico|2024-2026|425000|n|14a5917a42aa|4|coupe|Rolls-Royce
Rolls-Royce Cullinan|563|V.12 (2)T|2019-2026|400000|n|45a49171979a|5|suvg|Rolls-Royce
Rolls-Royce Dawn Black Badge|593|V.12 (2)T|2018-2021|320000|m|17a58171428a|5|conv|Rolls-Royce
W Motors Fenyr SuperSport|800|IN.6 (2)T|2019-2021|1700000|m|1a6a7131218a|2|hyper|W Motors
W Motors Lykan HyperSport|790|IN.6 (2)T|2014-2017|3600000|m|1a6a5131216a|2|hyper|W Motors
W Motors Ghiath|400|V.8|2025-2026|290000|n|9764914177aa|5|jeep|W Motors
Tesla Model S Plaid|1020|Elétrico|2021-2025|95000|n|1199a86873a7|5|sedan|Tesla
Tesla Model Y Long Range|517|Elétrico|2020-2026|49000|n|3285a96a8796|6|suv|Tesla
Tesla Roadster 2.5|288|Elétrico|2010-2012|90000|m|1286676a4257|5|conv|Tesla
Tesla Model X Plaid|1020|Elétrico|2021-2025|100000|n|3197a86897a7|5|suv|Tesla
Tesla Model 3 Performance|510|Elétrico|2024-2026|55000|n|1286a96a73a6|5|sedan|Tesla
Tesla Cybertruck Cyberbeast|845|Elétrico|2024-2026|115000|n|7376a86879a7|5|pickup|Tesla
Porsche 911 GT3 Touring Ocelot|510|BX.6|2024-2025|420000|m|1a4a918342aa|7|coupe|Porsche
Porsche 911 GT3 S/C|510|BX.6|2026-2026|275000|n|194a818342aa|7|conv|Porsche
Porsche 911 Turbo S|711|BX.6 (2)T + elétrico|2026-2026|270000|n|1a6a9173329a|7|coupe|Porsche
Porsche Cayenne Turbo Electric|1156|Elétrico|2026-2026|163000|n|3798928897a9|7|suv|Porsche
Porsche Cayenne Turbo Electric Coupe|1156|Elétrico|2026-2026|168000|n|3798928875a9|6|suvc|Porsche
Porsche 911 Turbo S Cabriolet|711|BX.6 (2)T + elétrico|2026-2026|284000|n|197a817342aa|7|conv|Porsche
Porsche Macan GTS|440|V.6 (2)T|2022-2025|92000|n|498592839789|9|suv|Porsche
Porsche Macan GTS Electric|563|Elétrico|2026-2026|110000|n|3795928a97a9|8|suv|Porsche
Porsche Cayenne GTS Coupe|500|V.8 (2)T|2024-2026|137000|n|499692817599|8|suvc|Porsche
Porsche 911 R|500|BX.6|2016-2017|420000|m|1a6a7184426a|7|coupe|Porsche
Porsche 911 Targa 4S|480|BX.6 (2)T|2026-2026|180000|n|197a82844299|7|conv|Porsche
Porsche 911 Carrera 4S|480|BX.6 (2)T|2026-2026|164500|n|1a6a92844299|7|coupe|Porsche
Porsche 911 Targa 4 GTS E-Hybrid|541|BX.6 (2)T + elétrico|2025-2026|203000|n|197a81844299|7|conv|Porsche
Porsche 911 Carrera 4S Cabriolet|480|BX.6 (2)T|2026-2026|178000|n|197a82844299|7|conv|Porsche
Porsche 911 Spirit 70 Edition|541|BX.6 (2)T + elétrico|2026-2026|254000|n|197a8184429a|7|conv|Porsche
Porsche 911 Carrera 4 GTS Cabriolet E-Hybrid|541|BX.6 (2)T + elétrico|2025-2026|203000|n|197a81844299|7|conv|Porsche
Porsche 911 Carrera GTS Cabriolet E-Hybrid|541|BX.6 (2)T + elétrico|2025-2026|195000|n|197a82844299|7|conv|Porsche
Porsche 911 Carrera GTS E-Hybrid|541|BX.6 (2)T + elétrico|2025-2026|181000|n|1a6a92844299|7|coupe|Porsche
Porsche 911 Carrera 4 GTS E-Hybrid|541|BX.6 (2)T + elétrico|2025-2026|189000|n|1a6a92844299|7|coupe|Porsche
Porsche Taycan GTS|598|Elétrico|2025-2026|150000|n|17a6928a74a9|7|fast|Porsche
Porsche Taycan GTS Sport Turismo|598|Elétrico|2025-2026|152000|n|2796928a95a9|7|wagon|Porsche
Porsche Panamera Turbo S E-Hybrid Executive|782|V.8 (2)T + elétrico|2025-2026|245000|n|19a791747499|7|fast|Porsche
Porsche Panamera GTS|500|V.8 (2)T|2025-2026|160000|n|19a792827499|8|fast|Porsche
Porsche 911 GT3 Touring|510|BX.6|2025-2026|236000|n|1a4a91834299|7|coupe|Porsche
Porsche Macan Turbo|639|Elétrico|2024-2026|109000|n|3796928a97a9|8|suv|Porsche
Porsche 911 GT3|510|BX.6|2025-2026|236000|n|1a4a91834299|7|coupe|Porsche
Porsche Cayenne GTS|500|V.8 (2)T|2024-2026|132000|n|499692819799|8|suv|Porsche
Porsche Taycan Turbo GT|1100|Elétrico|2025-2026|235000|n|17a9918874a9|6|fast|Porsche
Porsche Carrera GT|612|V.10|2004-2006|3000000|m|1a5a4171214a|2|spider|Porsche
Porsche Taycan Turbo S Cross Turismo|952|Elétrico|2025-2026|215000|n|4798918895a9|6|wagon|Porsche
Porsche Cayenne Turbo E-Hybrid Coupe|729|V.8 (2)T + elétrico|2024-2026|169000|n|499792747599|7|suvc|Porsche
Porsche Taycan Turbo S|952|Elétrico|2025-2026|212000|n|17a8918874a9|6|fast|Porsche
Porsche Taycan Turbo S Sport Turismo|952|Elétrico|2025-2026|215000|n|2798918895a9|6|wagon|Porsche
Porsche 718 Spyder RS|500|BX.6|2024-2025|250000|m|1a7a8184429a|7|conv|Porsche
Porsche Cayenne Turbo GT|670|V.8 (2)T|2022-2025|215000|n|499891817599|7|suvc|Porsche
Porsche 911 S-T|525|BX.6|2024-2024|560000|m|1a6a918342aa|6|coupe|Porsche
Porsche Cayenne Turbo E-Hybrid|729|V.8 (2)T + elétrico|2024-2026|164500|n|499692749799|8|suv|Porsche
Porsche Panamera GTS Sport Turismo|480|V.8 (2)T|2021-2023|105000|m|298892829589|8|wagon|Porsche
Porsche Panamera Turbo S E-Hybrid Sport Turismo|700|V.8 (2)T + elétrico|2021-2023|150000|m|299792849589|8|wagon|Porsche
Porsche 911 Sport Classic|550|BX.6 (2)T|2023-2023|420000|m|1a6a9183429a|7|coupe|Porsche
Porsche 911 GT3 RS|525|BX.6|2023-2025|330000|m|1a4a918342aa|7|coupe|Porsche
Porsche 918 Spyder|887|V.8 + elétrico|2014-2015|2800000|m|1a6a5174216a|2|spider|Porsche
Porsche 911 GT2 RS|700|BX.6|2018-2019|420000|m|1a4a8181328a|7|coupe|Porsche
Porsche 718 Cayman GT4|420|BX.6|2020-2024|120000|m|1a4a92844289|8|coupe|Porsche
Porsche 718 Cayman GTS|400|BX.6|2020-2025|98000|n|1a5a92854289|9|coupe|Porsche
Porsche 718 Spyder|420|BX.6|2020-2024|118000|m|197882844289|8|conv|Porsche
Porsche 718 Cayman GT4 RS|500|BX.6|2022-2025|205000|m|1a4a91844289|7|coupe|Porsche
Porsche 911 Dakar|480|BX.6 (2)T|2023-2024|265000|m|4a6a9184429a|7|coupe|Porsche
Porsche 718 Boxster GTS|400|BX.6|2020-2025|101000|n|197a82854289|9|conv|Porsche
Rimac Nevera|1914|Elétrico|2022-2026|2400000|n|176a7168218a|2|hyper|Rimac
Rimac Nevera R|2107|Elétrico|2025-2026|2700000|n|175a7168218a|2|hyper|Rimac
Volvo XC60 Ultra|455|2.0 T + elétrico|2022-2026|68000|n|4485a4668787|7|suv|Volvo
Volvo XC90 Ultra|455|2.0 T + elétrico|2022-2026|84000|n|4495a466a797|6|suvg|Volvo
Volvo EX60|680|Elétrico|2026-2026|66000|n|3286a56a8797|6|suv|Volvo
Volvo V90 Ultimate|455|2.0 T + elétrico|2021-2026|78000|n|2486a4679587|6|wagon|Volvo
Volvo EC40|402|Elétrico|2022-2026|56000|n|3284a66a7597|5|suvc|Volvo
Volvo XC40 Ultimate|262|1.5 T + elétrico|2019-2026|44000|n|4483a5688677|7|suv|Volvo
Volvo C70 T5|230|2.5 T|2006-2013|9000|m|145654674215|7|conv|Volvo
Volvo C30 T5 R-Design|230|2.5 T|2007-2013|8000|m|152873676337|9|hatch|Volvo
Volvo EX40|402|Elétrico|2021-2026|54000|n|3284a66a8787|6|suv|Volvo
Volvo EM90|268|Elétrico|2024-2026|112000|n|21a3a56aa6a7|4|van|Volvo
Volvo S90 Ultimate|455|2.0 T + elétrico|2021-2026|74000|n|1486a4677387|6|sedan|Volvo
Volvo XC90 V8|315|V.8|2006-2011|10000|m|445562649626|9|suv|Volvo
Volvo V40 R-Design|254|2.0 T|2013-2019|16000|m|153874666337|9|hatch|Volvo
Volvo XC70|462|1.5 T + elétrico|2026-2026|46000|n|4486a5679587|6|wagon|Volvo
Volvo ES90|670|Elétrico|2026-2026|95000|n|11a7a56a74a8|5|fast|Volvo
Volvo EX30|429|Elétrico|2024-2026|46000|n|3284a66a8797|6|suv|Volvo
Volvo EX30 Cross Country|429|Elétrico|2025-2026|47000|n|5284a66a8797|6|suv|Volvo
Volvo V60 Polestar Engineered|455|2.0 T + elétrico|2020-2025|72000|n|2486a4679587|6|wagon|Volvo
Volvo S60 Polestar Engineered|455|2.0 T + elétrico|2020-2024|70000|n|1486a4677387|6|sedan|Volvo
Volvo EX90|517|Elétrico|2024-2026|82000|n|3285a56aa797|5|suvg|Volvo
Smart EQ ForFour|80|Elétrico|2020-2021|20000|m|2153686a4263|6|mini|Smart
Smart 5|638|Elétrico|2025-2026|46000|n|3186986a8794|6|suv|Smart
Smart 3|422|Elétrico|2023-2026|40000|n|3184986a7594|5|suvc|Smart
Smart EQ ForTwo Cabrio|80|Elétrico|2020-2024|24000|n|2153686a4283|6|mini|Smart
Smart 2|80|Elétrico|2026-2026|24000|n|2153686a4293|6|mini|Smart
Smart 1|272|Elétrico|2023-2026|36000|n|3183986a8694|6|suv|Smart
Smart EQ ForTwo|80|Elétrico|2020-2024|20000|n|2153686a4283|6|mini|Smart
Polestar 4 SUV Performance|544|Elétrico|2024-2026|76000|n|3185966a8796|5|suv|Polestar
Polestar 4 Performance|544|Elétrico|2024-2026|72000|n|3185966a7596|4|suvc|Polestar
Polestar 2 BST 270 Edition|496|Elétrico|2023-2023|58000|m|1196976a7486|5|fast|Polestar
Polestar 1|619|2.0 SC T + elétrico|2020-2021|130000|m|137984663277|5|coupe|Polestar
Polestar 3 Performance|517|Elétrico|2024-2026|70000|n|3185966a8796|5|suv|Polestar
Polestar 5 Performance|872|Elétrico|2026-2026|140000|n|11a8966874a7|4|fast|Polestar
RAM 1500 Limited V8|400|V.8 + elétrico|2021-2026|76000|n|776592527a86|7|pickup|RAM
RAM 1500 Ramcharger Tungsten|663|V.6 + elétrico|2026-2026|92000|n|777693557a97|7|pickup|RAM
RAM 1500 Tungsten|540|IN.6 (2)T|2025-2026|88000|n|776693517a97|7|pickup|RAM
RAM Rampage Laramie|272|2.0 T|2024-2026|46000|n|775495547a86|8|pickup|RAM
RAM SRT 1500 TRX|777|V.8 SC|2026-2026|102000|n|a76892417a97|7|pickup|RAM
RAM 1500 REV Tungsten|654|Elétrico|2026-2026|92000|n|7575955a79a7|6|pickup|RAM
RAM 2500 Limited LongHorn|430|IN.6 Td|2025-2026|86000|n|776493537a96|7|pickup|RAM
RAM SRT 1500 Rumble Bee|777|V.8 SC|2026-2026|90000|n|776892417a97|7|pickup|RAM
Xiaomi SU7 Max|664|Elétrico|2024-2026|44000|n|1487997a73a6|6|sedan|Xiaomi
Xiaomi YU7 Max|690|Elétrico|2025-2026|47000|n|3487997a87a6|7|suv|Xiaomi
Xiaomi SU7 Ultra|1550|Elétrico|2025-2026|74000|n|148a987873a6|6|sedan|Xiaomi
Xiaomi SkyNomad N90|416|1.5 T + elétrico|2026-2026|44000|n|34849977a7a6|7|suvg|Xiaomi
Xiaomi SkyNomad N70|416|1.5 T + elétrico|2026-2026|36000|n|3484997787a6|7|suv|Xiaomi
Peugeot 208 GTi|208|1.6 T|2013-2018|12000|m|153855576333|9|hatch|Peugeot
Peugeot 308 GTi|270|1.6 T|2015-2020|17000|m|153875566354|9|hatch|Peugeot
Peugeot 408|240|1.6 T + elétrico|2022-2026|46000|n|448396587584|6|suvc|Peugeot
Peugeot e-208 GTi|281|Elétrico|2026-2026|42000|n|1258965a6395|7|hatch|Peugeot
Peugeot e-5008|320|Elétrico|2024-2026|54000|n|3284975aa694|6|suvg|Peugeot
Peugeot 308 GT|225|1.6 T + elétrico|2021-2026|44000|n|246596596374|7|hatch|Peugeot
Peugeot 308 CC|165|1.6 T|2009-2014|8000|m|145565574232|7|conv|Peugeot
Peugeot 308 GT SW|225|1.6 T + elétrico|2021-2026|46000|n|248496599574|6|wagon|Peugeot
Peugeot RCZ R|270|1.6 T|2013-2015|17000|m|155975564234|8|coupe|Peugeot
Peugeot 508 PSE SW|360|1.6 T + elétrico|2021-2024|58000|m|248595589584|6|wagon|Peugeot
Peugeot 508 PSE|360|1.6 T + elétrico|2021-2024|56000|m|149595587484|6|fast|Peugeot
Peugeot 508 SW|225|1.6 T + elétrico|2018-2024|50000|n|248495599574|6|wagon|Peugeot
Peugeot e-308 GT|156|Elétrico|2023-2026|46000|n|2264975a6394|6|hatch|Peugeot
Peugeot e-308 GT SW|156|Elétrico|2023-2026|48000|n|2283975a9594|5|wagon|Peugeot
Peugeot 408 Sedan|170|1.6 T|2014-2022|21000|n|147576577363|7|sedan|Peugeot
Peugeot 5008 GT|225|1.6 T + elétrico|2024-2026|50000|n|44839559a684|7|suvg|Peugeot
Peugeot e-2008 GT|156|Elétrico|2020-2026|42000|n|3282975a8684|6|suv|Peugeot
Peugeot 508|225|1.6 T + elétrico|2018-2024|48000|n|149496597474|6|fast|Peugeot
Peugeot e-3008|320|Elétrico|2024-2026|50000|n|3284975a8694|6|suv|Peugeot
Peugeot e-208 GT|156|Elétrico|2020-2026|40000|n|2264975a6384|6|hatch|Peugeot
Peugeot 3008 GT|225|1.6 T + elétrico|2024-2026|46000|n|448396598684|7|suv|Peugeot
Škoda Epiq|208|Elétrico|2026-2026|32000|n|3483987a6694|7|suv|Škoda
Škoda Fabia Monte Carlo|150|1.4 T|2022-2026|23000|n|265597776383|9|hatch|Škoda
Škoda Peaq|295|Elétrico|2026-2026|52000|n|3483987a8694|7|suv|Škoda
Škoda Enyaq vRS iV|335|Elétrico|2022-2026|58000|n|2477977a8696|7|suv|Škoda
Škoda Octavia Sportline Estate|195|2.0 T|2020-2026|38000|n|567597779574|8|wagon|Škoda
Škoda Enyaq vRS iV Coupe|335|Elétrico|2022-2026|60000|n|2477977a7596|7|suvc|Škoda
Škoda Kodiaq Sportline iV|204|1.5 T + elétrico|2024-2026|48000|n|46839779a684|8|suvg|Škoda
Škoda Octavia Sportline|195|2.0 T|2020-2026|36000|n|565597776374|8|hatch|Škoda
Škoda Kodiaq vRS|265|2.0 T|2024-2026|54000|n|36779675a686|9|suvg|Škoda
Škoda Enyaq Sportline iV|282|Elétrico|2021-2026|52000|n|3483987a8684|7|suv|Škoda
Škoda Enyaq Sportline iV Coupe|282|Elétrico|2022-2026|54000|n|3483987a7594|6|suvc|Škoda
Škoda Elroq Sportline 85|282|Elétrico|2025-2026|44000|n|3483987a8694|7|suv|Škoda
Škoda Elroq vRS|335|Elétrico|2025-2026|54000|n|2477977a8696|8|suv|Škoda
Škoda Octavia vRS iV Estate|265|2.0 T + elétrico|2020-2026|46000|n|467796799576|8|wagon|Škoda
Škoda Superb iV|265|2.0 T + elétrico|2020-2026|50000|n|169496797474|7|fast|Škoda
Škoda Scala Monte Carlo|150|1.5 T|2022-2026|27000|n|265597776383|9|hatch|Škoda
Škoda Superb iV Estate|265|2.0 T + elétrico|2020-2026|51000|n|268496799574|7|wagon|Škoda
Škoda Octavia vRS iV|265|2.0 T + elétrico|2020-2026|45000|n|475896796375|9|hatch|Škoda
Škoda Kamiq Monte Carlo|150|1.4 T|2020-2026|29000|n|467397776674|9|suv|Škoda
Škoda Octavia Scout Estate|195|2.0 T|2020-2026|40000|n|767597779574|8|wagon|Škoda
Škoda Karoq Sportline|195|2.0 T|2022-2026|37000|n|467497768684|8|suv|Škoda
Toyota Corolla GRMn|304|1.6 T|2026-2026|55000|n|1a5999a66386|10|hatch|Toyota
Toyota Celica T-Sport|183|1.8|1999-2006|6000|m|1a3848974214|10|coupe|Toyota
Toyota Land Cruiser Hybrid|457|V.6 (2)T + elétrico|2025-2026|98000|n|689498a59795|9|suvg|Toyota
Toyota Aqua|116|1.5 + elétrico|2021-2026|19000|n|29548aaa4273|10|mini|Toyota
Toyota Hilux BEV|196|Elétrico|2026-2026|52000|n|78629aaa7994|9|pickup|Toyota
Toyota Highlander Limited|318|Elétrico|2026-2026|55000|n|37849aaaa694|9|suvg|Toyota
Toyota bZ4X Touring|343|Elétrico|2026-2026|46000|n|27859aaa9594|8|wagon|Toyota
Toyota Hilux Rogue|204|2.8 Td + elétrico|2026-2026|46000|n|7a639aa87a84|10|pickup|Toyota
Toyota Corolla Cross GR|196|2.0 + elétrico|2026-2026|34000|n|396699a98684|10|suv|Toyota
Toyota GR GT|650|V.8 (2)T + elétrico|2026-2026|220000|n|195a76a22187|5|super|Toyota
Toyota Hilux GR Sport II|224|2.8 Td|2023-2026|54000|n|7a5499a57a86|10|pickup|Toyota
Toyota C-HR+|224|Elétrico, 2 motores|2026-2026|40000|n|37839aaa8694|9|suv|Toyota
Toyota Yaris Cross Hybrid|132|1.5 + elétrico|2021-2026|30000|n|49729aaa6674|10|suv|Toyota
Toyota Land Cruiser i-Force MAX|326|2.4 + elétrico|2024-2026|60000|n|aa6499a67785|9|jeep|Toyota
Toyota 4Runner TRD Pro i-Force MAX|326|2.4 + elétrico|2025-2026|69000|n|aa6499a67785|9|jeep|Toyota
Toyota 4Runner Limited i-Force MAX|326|2.4 + elétrico|2025-2026|68000|n|9a6499a67785|9|jeep|Toyota
Toyota Century SUV|411|V.6 + elétrico|2023-2026|170000|n|48a498a79795|5|suvg|Toyota
Toyota bZ3|245|Elétrico|2023-2026|25000|n|17749aaa7393|9|sedan|Toyota
Toyota Tacoma Limited i-Force MAX|326|2.4 + elétrico|2024-2026|62000|n|7a6399a67a84|10|pickup|Toyota
Toyota Century|451|V.8 + elétrico|2018-2026|130000|n|18a497a47385|5|sedan|Toyota
Toyota Crown Sport|302|2.5 + elétrico|2023-2026|41000|n|49849aa87584|9|suvc|Toyota
Toyota Crown Sedan|302|2.5 + elétrico|2023-2026|42000|n|19859aa97384|9|sedan|Toyota
Toyota Prius Prime|224|2.0 + elétrico|2023-2026|38000|n|29659aa96384|10|hatch|Toyota
Toyota Crown Estate|302|2.5 + elétrico|2025-2026|44000|n|49849aa88684|10|suv|Toyota
Toyota Venza Limited|219|2.5 + elétrico|2021-2024|43000|n|49839aa98674|10|suv|Toyota
Toyota Land Cruiser 70|204|2.8 Td|2023-2026|48000|n|aa539aa67785|9|jeep|Toyota
Toyota Copen GR Sport|64|0.7|2019-2026|17000|n|195589a84274|10|conv|Toyota
Toyota Corolla Hatchback|196|2.0 + elétrico|2023-2026|26000|n|29559aaa6383|10|hatch|Toyota
Toyota Camry XSE|235|2.5 + elétrico|2025-2026|36000|n|19859aa97384|9|sedan|Toyota
Toyota Grand Highlander Hybrid MAX|362|2.5 + elétrico|2024-2026|60000|n|498499a7a684|10|suvg|Toyota
Toyota Mirai Fuel Cell|182|Hidrogênio + elétrico|2021-2026|52000|n|198499a67374|9|sedan|Toyota
Toyota SW4 GR-Sport|224|2.8 Td|2021-2026|62000|n|597499a78686|10|suv|Toyota
Toyota Sequoia Capstone i-Force Max|437|V.6 (2)T + elétrico|2023-2026|84000|n|498698a4a794|9|suvg|Toyota
Toyota SW4 Diamond|204|2.8 Td|2021-2026|58000|n|698499a78684|10|suv|Toyota
Toyota Crown Platinum|340|2.4 T + elétrico|2023-2026|55000|n|198599a87384|9|sedan|Toyota
Toyota GR86|228|2.4|2022-2026|31000|n|1a5899a74284|10|coupe|Toyota
Toyota GR Supra|382|IN.6 T|2020-2026|57000|n|1a5a98a54286|10|coupe|Toyota
Zenvo TSR-S|1177|V.8 (2)SC|2020-2023|1800000|m|1a6a7131218a|2|hyper|Zenvo
Zenvo Aurora Tur|1850|V.12 (4)SC + elétrico|2025-2026|2900000|m|1a6a7131218a|2|hyper|Zenvo
Zenvo Aurora Agil|1850|V.12 (4)SC + elétrico|2025-2026|2800000|m|1a6a7131218a|2|hyper|Zenvo
Suzuki Swift|82|1.2 + elétrico|2024-2026|19000|n|275359996382|10|hatch|Suzuki
Suzuki Grand Vitara V6|230|V.6|2009-2015|8000|m|476438966631|10|suv|Suzuki
Suzuki Jimny|101|1.5|2018-2026|26000|n|a85279967773|9|jeep|Suzuki
Suzuki SX4 S-Cross|140|1.4 T|2021-2026|27000|n|477379976672|9|suv|Suzuki
Suzuki Swift Sport|138|1.4 T|2018-2024|25000|n|275459986372|9|hatch|Suzuki
Suzuki Vitara|180|Elétrico|2025-2026|36000|n|35827a9a8693|8|suv|Suzuki
Renault Dacia Bigster|155|1.2 T + elétrico|2025-2026|27000|n|447279796682|8|suv|Renault
Renault Sport Clio R.S. V6|230|V.6|2001-2005|55000|m|154864576337|7|hatch|Renault
Renault Sport Clio R.S. Trophy|220|1.6 T|2013-2018|16000|m|153856676334|9|hatch|Renault
Renault Laguna|230|V.6|2001-2007|5000|m|145546576312|9|sedan|Renault
Renault Talisman Initiale|228|2.0 T|2016-2022|17000|m|146577676353|7|sedan|Renault
Renault Dacia Striker|155|1.2 T + elétrico|2026-2026|28000|n|2474797a9582|7|wagon|Renault
Renault Niagara|163|1.3 T|2026-2026|32000|n|755397657884|7|pickup|Renault
Renault Koleos Iconic|245|1.5 T + elétrico|2025-2026|40000|n|448397688684|7|suv|Renault
Renault Dacia Duster|155|1.2 T + elétrico|2024-2026|23000|n|647259796682|8|suv|Renault
Renault Twingo e-Tech|82|Elétrico|2026-2026|23000|n|2253686a4283|6|mini|Renault
Renault Filante E-Tech|250|1.5 T + elétrico|2026-2026|36000|n|448397688684|7|suv|Renault
Renault 5 Turbo 3E|540|Elétrico|2026-2026|180000|m|2277966a63a5|5|hatch|Renault
Renault Boreal|163|1.3 T|2025-2026|32000|n|447397676684|7|suv|Renault
Renault Espace e-Tech|200|1.2 T + elétrico|2023-2026|46000|n|448397698684|7|suv|Renault
Renault Austral e-Tech|200|1.3 T + elétrico|2022-2026|42000|n|448397698684|7|suv|Renault
Renault Captur e-Tech|160|1.6 + elétrico|2020-2026|30000|n|447397696674|7|suv|Renault
Renault Megane e-Tech PHEV|160|1.6 + elétrico|2021-2024|38000|n|2464976a6374|7|hatch|Renault
Renault Talisman Initiale Estate|228|2.0 T|2016-2022|18000|m|247577679553|7|wagon|Renault
Renault Symbioz e-Tech|145|1.6 + elétrico|2024-2026|35000|n|4482976a8684|7|suv|Renault
Renault Scenic e-Tech|220|Elétrico|2024-2026|47000|n|3283986a8694|6|suv|Renault
Renault Megane e-Tech PHEV Sport Tourer|160|1.6 + elétrico|2021-2024|39000|n|2484976a9574|7|wagon|Renault
Renault Sport Sandero R.S.|150|2.0|2015-2021|13000|m|153748776352|9|hatch|Renault
Renault Zoe|135|Elétrico|2020-2024|33000|n|2263986a6384|6|hatch|Renault
Renault Rafale e-Tech|200|1.2 T + elétrico|2024-2026|48000|n|448397697584|6|suvc|Renault
Renault Sport Megane R.S. Ultime|300|1.8 T|2023-2023|50000|m|154996666376|8|hatch|Renault
Renault Arkana e-Tech|160|1.6 + elétrico|2021-2026|36000|n|448297697574|7|suvc|Renault`;
/* Caminhões e ônibus: nome | hp | motor | anos | US$ | e=preço estimado, h=potência a conferir | 14 notas (a=10) | uso | desenho | marca */
const CAM=`DAF XB|310|6 cilindros Td|2023-2026|75000|e|35676784566538|d|bau|DAF
DAF XBC|310|6 cilindros Td|2023-2026|90000|e|96774855a76544|o|bas|DAF
DAF XD|450|6 cilindros Td|2022-2026|100000|e|26a848798878a3|e|cav|DAF
DAF XDC|450|6 cilindros Td|2022-2026|143900||96774855a77844|o|bas|DAF
DAF XF|530|6 cilindros Td|2021-2026|106900||26a848798889a3|e|cav|DAF
DAF XFC|530|6 cilindros Td|2021-2026|145500||96774855a78944|o|bas|DAF
DAF XG+|660|6 cilindros 15.0 Td|2021-2026|170000|e|26a8487a88aaa3|e|cav|DAF
Ford 4445 XD|450|6 cilindros 12.7 Td|2024-2026|148000|e|95675845a76844|o|bas|Ford
Ford F-Max|510|6 cilindros 12.7 Td|2018-2026|140400||259858698878a3|e|cav|Ford
Freightliner 114SD Plus|525|6 cilindros 12.8 Td|2023-2026|234500||96674845a76944|o|bicb|Freightliner
Freightliner Cascadia|525|6 cilindros Td|2024-2026|174999||269848898879a3|e|bic|Freightliner
Freightliner M2 106 Plus|360|6 cilindros Td|2023-2026|115000|e|35576774565638|d|bau|Freightliner
Hyundai HR|130|2.5 Td|2005-2026|32000|e|2644889333422a|l|leve|Hyundai
Hyundai XCient|540|6 cilindros Td|2013-2026|150000|e|259848698869a3|e|cav|Hyundai
International HX 620|605|6 cilindros 15.0 Td|2016-2026|170000||95674845a77a44|o|bicb|International
International Lonestar|605|6 cilindros 15.0 Td|2008-2024|175000|e|25984859879aa3|e|bic|International
International LT 625|565|6 cilindros 15.0 Td|2016-2026|149900||259848698869a3|e|bic|International
International MV|360|6 cilindros Td|2018-2026|104900||34576774565638|d|bau|International
Isuzu Giga|520|6 cilindros Td|2015-2026|159500||26985a698879a3|e|cav|Isuzu
Iveco Eurocargo|320|6 cilindros Td|2015-2026|70000|e|34577774565538|d|bau|Iveco
Iveco Evadys|400|6 cilindros Td|2016-2026|267000|h|13a8486a3877a3|b|bus|Iveco
Iveco S-Way|580|6 cilindros 13 Td|2019-2026|142200||25985869887aa3|e|cav|Iveco
Iveco T-Way|540|6 cilindros 13 Td|2021-2026|130000|e|95675845a76944|o|bas|Iveco
Iveco X-Way|580|6 cilindros 13 Td|2017-2026|101500||95675845a76a44|o|bas|Iveco
Kenworth C580|605|6 cilindros 15.0 Td|2024-2026|300000|e|59883939a88a52|p|bicb|Kenworth
Kenworth T680|605|6 cilindros 15.0 Td|2012-2026|193301||28984969888aa3|e|bic|Kenworth
Kenworth T880|605|6 cilindros 15.0 Td|2013-2026|220905||98674945a78a44|o|bicb|Kenworth
Kenworth W900L|605|6 cilindros 15.0 Td|1990-2026|230000|e|2998494985aaa3|e|bic|Kenworth
Kenworth W990|605|6 cilindros 15.0 Td|2018-2026|215000|e|28984969889aa3|e|bic|Kenworth
Kia Bongo|130|2.5 Td|2004-2026|33000||5744889333422a|l|leve|Kia
Mack Anthem|540|6 cilindros 13 Td|2025-2026|155000|e|369848698889a3|e|bic|Mack
Mack Granite|540|6 cilindros 13 Td|2026-2027|200000|e|a6674845a78944|o|bicb|Mack
Mack Pinnacle|505|6 cilindros 13 Td|2006-2026|148000|e|369848698878a3|e|bic|Mack
Mack Pioneer|540|6 cilindros 13 Td|2025-2026|185000|e|369848698889a3|e|bic|Mack
MAN Lion's Coach|520|6 cilindros Td|2017-2026|369000||14a8386a3899a3|b|bus|MAN
MAN TGL|250|Diesel turbo Td|2020-2026|64000|eh|35576774565438|d|bau|MAN
MAN TGM|320|6 cilindros Td|2020-2026|81100||35576774566538|d|bau|MAN
MAN TGS|560|6 cilindros Td|2020-2026|150000|e|96674845a77944|o|bas|MAN
MAN TGX|640|6 cilindros 15.2 Td|2020-2026|180000|e|26984869889aa3|e|cav|MAN
Mercedes-Benz Actros L|625|6 cilindros Td|2021-2026|158000|e|2699486989aaa3|e|cav|Mercedes-Benz
Mercedes-Benz Actros L ProCabin|625|6 cilindros Td|2024-2026|165700||269948798aaaa3|e|cav|Mercedes-Benz
Mercedes-Benz Arocs|625|6 cilindros Td|2013-2026|141100||96684845a88a44|o|bas|Mercedes-Benz
Mercedes-Benz Atego|299|6 cilindros Td|2013-2026|113100|h|35586774576538|d|bau|Mercedes-Benz
Mercedes-Benz Tourismo|456|6 cilindros Td|2017-2026|449300|h|14a9386a3998a3|b|bus|Mercedes-Benz
Mitsubishi Fuso Super Great|530|6 cilindros 12.8 Td|2023-2026|173900||269859698879a3|e|cav|Mitsubishi Fuso
Peterbilt 567|605|6 cilindros 15.0 Td|2013-2026|183900||98674945a78a44|o|bicb|Peterbilt
Peterbilt 579|605|6 cilindros 15.0 Td|2012-2026|196777||28984969888aa3|e|bic|Peterbilt
Peterbilt 589|605|6 cilindros 15.0 Td|2023-2026|234900||2898495987aaa3|e|bic|Peterbilt
Renault D-Wide|430|6 cilindros 11 Td|2013-2026|90000|e|34576774565738|d|bau|Renault
Renault K 540|540|6 cilindros 13 Td|2013-2026|125000|e|95674845a77944|o|bas|Renault
Renault T-High|540|6 cilindros 13 Td|2021-2026|110700||259848698889a3|e|cav|Renault
Scania G-560 XT|560|6 cilindros 13 Td|2021-2026|193600||97674945a78944|o|bas|Scania
Scania P-360|360|Diesel turbo Td|2018-2026|144400||36576874567638|d|bau|Scania
Scania R-560|560|6 cilindros 13 Td|2021-2026|187800||279849698899a3|e|cav|Scania
Scania R-560 Dynamic|560|6 cilindros 13 Td|2026-2026|195000|e|279849798999a3|e|cav|Scania
Scania R-770 V8|770|V.8 16.4 Td|2020-2026|255000|e|48983939a8aa92|p|cav|Scania
Scania S-560|560|6 cilindros 13 Td|2021-2026|195000|e|2798496988a9a3|e|cav|Scania
Scania S-560 Dynamic|560|6 cilindros 13 Td|2026-2026|202000|e|2798497989a9a3|e|cav|Scania
Scania S-770 V8|770|V.8 16.4 Td|2020-2026|261500||48983939a8aa92|p|cav|Scania
Scania Touring|500|6 cilindros 13 Td|2009-2026|277100||15a8396a3898a3|b|bus|Scania
Volkswagen Constellation|540|6 cilindros Td|2005-2026|148900||269868698869a3|e|cav|Volkswagen
Volkswagen Delivery 11.180|175|Diesel turbo Td|2017-2026|73500||35578774564338|d|bau|Volkswagen
Volkswagen Meteor|540|6 cilindros 13 Td|2020-2026|158800||269868698879a3|e|cav|Volkswagen
Volvo 9800|500|6 cilindros 13 Td|2018-2026|420000|e|15a9386a3898a3|b|bus|Volvo
Volvo FE-350|350|6 cilindros Td|2013-2026|110000|e|36586774566638|d|bau|Volvo
Volvo FH-540 Globetrotter|540|6 cilindros 13 Td|2012-2026|209100||279948698899a3|e|cav|Volvo
Volvo FH-540 Globetrotter Aero|540|6 cilindros 13 Td|2024-2026|221000|e|279948798999a3|e|cav|Volvo
Volvo FH16-780|780|6 cilindros 17 Td|2024-2026|182000|e|48993839a8aa92|p|cav|Volvo
Volvo FH16-780 Aero|780|6 cilindros 17 Td|2024-2026|187100||48993849a9aa92|p|cav|Volvo
Volvo FMX-540|540|6 cilindros 13 Td|2013-2026|254500||97684845a78944|o|bas|Volvo
Volvo VHD|500|6 cilindros 13 Td|2000-2026|185000|e|97684845a77844|o|bicb|Volvo
Volvo VNL-860|540|6 cilindros 13 Td|2024-2026|183950||279948698899a3|e|bic|Volvo
Volvo VNR-660|540|6 cilindros 13 Td|2018-2026|160000|e|27994869887995|e|bic|Volvo
Volvo VNX|540|6 cilindros 13 Td|2026-2027|210000|e|48993839a88992|p|bic|Volvo
Western Star 47X|525|6 cilindros Td|2021-2026|203500||a6674845a77944|o|bicb|Western Star
Western Star 49X|605|6 cilindros Td|2020-2026|199900||a6674845a78a44|o|bicb|Western Star
Western Star 57X|600|6 cilindros Td|2022-2026|195000|e|36984869888aa3|e|bic|Western Star`;
const FT=['Off-road','Resistência à depreciação','Conforto','Segurança','Manutenção barata','Confiabilidade','Economia','Espaço','Capacidade de carga','Tecnologia','Prestígio','Força na subida','Viagem longa','Manobra na cidade'];
const USO={e:'Estrada',o:'Obra e fora de estrada',p:'Carga muito pesada',d:'Distribuição',l:'Entrega urbana',b:'Ônibus de viagem'};
const FE=['Off-road','Resistência à depreciação','Conforto','Esportividade','Segurança','Manutenção barata','Confiabilidade','Economia','Espaço','Capacidade de carga','Tecnologia','Prestígio'];
const CO=['#d9402b','#2c6bd1','#e9ebee','#33373d','#8d949e','#0f6b57','#f0a41c','#6a2140','#b9c4cc','#1c3a6b'];
const SH={sedan:['M10 60C9 50 12 45 22 43L58 38C74 26 88 20 108 20 132 20 146 27 160 38L196 42C207 44 211 50 210 60L206 64H14Z','M66 38C80 28 92 24 106 24L108 38ZM112 24C130 24 142 30 152 38H113Z'],hatch:['M24 60C22 48 24 42 30 38L44 22C48 18 54 17 64 17H104C122 17 134 26 148 38L184 43C194 45 197 50 196 60L192 64H28Z','M44 37L54 23C57 21 60 21 66 21H92L93 37ZM97 21H104C118 21 128 28 138 37H98Z'],suv:['M14 58C12 44 13 36 18 32L28 14C31 10 36 9 44 9H112C126 9 134 16 148 32L190 36C202 38 206 44 205 58L201 62H18Z','M28 31L37 16C38 14 41 13 46 13H70V31ZM75 13H107V31H75ZM112 13C122 14 130 20 139 31H112Z'],pickup:['M8 58L9 36 86 34 92 14C93 10 97 9 102 9H130C140 9 146 16 156 32L198 36C208 38 211 44 210 58L206 62H12Z','M92 32L97 15C98 13 100 13 104 13H118V32ZM122 13H130C138 14 142 22 148 32H122Z'],wagon:['M12 60C10 46 12 40 18 37L32 20C36 17 42 16 52 16H118C134 16 146 26 160 38L196 42C207 44 211 50 210 60L206 64H16Z','M32 36L42 22C44 20 48 20 54 20H72V36ZM77 20H110V37H77ZM115 20H118C132 20 142 28 150 37H115Z'],coupe:['M10 60C9 48 14 44 26 42L54 38C74 24 92 19 112 19 132 19 146 28 160 38L198 44C208 46 212 52 210 60L206 64H14Z','M70 37C86 26 100 23 114 23 130 23 140 30 150 38H72Z'],super:['M8 60C6 50 10 44 22 40L60 34C82 24 98 21 114 21 136 21 150 32 168 42L204 50C212 53 214 58 211 62L206 64H12Z','M84 35C96 27 106 25 116 25 132 25 144 33 154 41L88 38Z'],van:['M12 60L13 20C13 12 18 8 28 8H140C156 8 164 18 176 36L196 41C206 44 208 50 207 60L203 64H16Z','M22 32V19C22 16 25 14 29 14H64V32ZM69 14H107V32H69ZM112 14H138C150 14 156 22 164 34L112 32Z'],conv:['M10 60C9 48 14 43 26 41L70 37 112 39 131 23 136 24 151 39 198 44C208 46 212 52 210 60L206 64H14Z','M117 38L131 26 144 39Z'],jeep:['M22 60L20 34 25 9H126L137 31 195 33Q204 34 204 43L203 60Z','M29 30L32 14H64V30ZM70 14H98V30H70ZM104 14H123L131 30H104Z'],suvg:['M11 58C10 44 11 34 14 30L22 11C24 7 29 6 36 6H128C139 6 147 14 157 30L197 34C206 36 209 42 209 58L205 62H15Z','M22 28L29 13Q31 10 36 10H58V28ZM63 10H95V28H63ZM100 10H128C137 11 143 19 149 28H100Z'],suvc:['M13 58C11 45 13 38 20 35L50 20C66 11 84 9 104 9 126 9 137 17 150 32L190 36C202 38 206 44 205 58L201 62H17Z','M42 33C57 20 72 14 88 13V32ZM93 13H104C122 13 131 20 141 31H93Z'],mini:['M42 60C39 46 41 38 45 32L54 15C57 10 62 9 70 9H112C126 9 136 19 146 33L170 38C178 40 180 48 179 60L175 64H46Z','M53 31L62 16C64 13 66 13 72 13H96V31ZM101 13H112C122 14 130 22 137 32H101Z'],fast:['M9 60C8 50 11 45 20 42L48 35C70 22 88 18 108 18 132 18 148 27 162 38L198 43C208 45 211 51 210 60L206 64H13Z','M48 38C68 27 86 22 104 22L106 38ZM111 22C130 22 142 29 153 38H111Z'],spider:['M8 60C6 50 10 44 22 40L58 35 84 27 92 28 97 39 126 41 145 27 149 28 168 43 204 50C212 53 214 58 211 62L206 64H12Z','M66 37L85 30 89 37ZM131 40L145 30 160 42Z'],hyper:['M6 60C4 50 8 43 20 38L58 34C82 22 100 18 116 18 140 18 156 31 172 43L206 52C214 55 215 59 212 62L207 64H10Z','M66 36L88 25 92 35ZM97 24C106 22 112 22 118 22 136 22 148 32 158 43L99 38Z'],track:['M12 58L26 44 60 45 74 40 98 42 118 48 158 46 206 56 210 62 200 65H20Z','M100 42L108 36 117 47Z'],furg:['M12 60L13 16C13 9 18 6 28 6H140C156 6 164 18 176 36L196 41C206 44 208 50 207 60L203 64H16Z','M118 12H138C150 12 156 22 164 34L118 31Z'],trator:['M58 46L64 8H112L118 32 186 34Q194 36 194 46V58H60Z','M69 13H88V32H66ZM93 13H107L112 32H93Z']};
const XT={jeep:'<rect x="9" y="24" width="12" height="25" rx="4" fill="#17181b"/><rect x="12.500" y="31" width="5" height="11" rx="2" fill="#8b9099"/><path d="M28 7H122" stroke="#17181b" stroke-width="2.500"/>',suvg:'<path d="M34 4.500H128" stroke="#8b9099" stroke-width="2"/>',hyper:'<path d="M4 27H40V31H6ZM24 30L27 39 32 38 30 30Z" fill="#17181b"/><path d="M62 52L84 44 80 58Z" fill="#17181b" opacity=".75"/>',super:'<path d="M62 52L82 45 78 57Z" fill="#17181b" opacity=".7"/>',spider:'<path d="M62 53L82 46 78 58Z" fill="#17181b" opacity=".7"/>',track:'<path d="M66 43L74 22H82L90 43M70 32H86" stroke="#17181b" stroke-width="3" fill="none"/><path d="M8 32H42V36H8ZM30 35L34 45" fill="#17181b" stroke="#17181b" stroke-width="2"/>',furg:'<path d="M66 12V58M66 34H112" stroke="#000" stroke-opacity=".25" stroke-width="1.500"/>',trator:'<path d="M150 34V14H155V34Z" fill="#3a3d44"/><path d="M130 40H186M130 46H186" stroke="#000" stroke-opacity=".3" stroke-width="2"/>'};
/* desenhos dos caminhões: [lataria, vidro, detalhes atrás, eixos, farol y] */
const CH='<path d="M12 49H150V57H12Z" fill="#2a2d33"/>',CB='M126 58V15Q126 8 133 8H188Q199 8 201 19L205 42V58Z',CG='M160 17H187Q192 17 193 23L196 36H160Z',NZ='M62 58V13Q62 7 68 7H112Q119 7 123 14L131 32 188 36Q203 38 205 49V58Z',NG='M96 14H111Q115 14 117 19L123 32H96Z',CP='<path d="M56 6H60V50H56Z" fill="#c9ced6"/>',CC='<path d="M16 28L112 20 120 48H30Z" fill="#8d949e"/><path d="M42 27L48 47M70 24L75 47M96 22L101 47" stroke="#000" stroke-opacity=".3" stroke-width="2"/>';
const TK={cav:[CB,CG,CH+'<path d="M36 44H78V49H36Z" fill="#17181b"/>',[42,70,178],45],bas:[CB,CG,CH+CC,[42,70,178],45],bau:[CB,CG,CH+'<path d="M10 7H120V50H10Z" fill="#dfe3e8"/><path d="M10 45H120" stroke="#000" stroke-opacity=".2" stroke-width="2"/>',[52,178],45],bic:[NZ,NG,CH+CP,[28,54,178],45],bicb:['M96 58V13Q96 7 102 7H116Q123 7 127 14L135 32 188 36Q203 38 205 49V58Z','M103 14H115Q119 14 121 19L127 32H103Z',CH+'<path d="M8 27L82 19 90 48H20Z" fill="#8d949e"/><path d="M32 26L38 47M58 23L63 47" stroke="#000" stroke-opacity=".3" stroke-width="2"/>',[34,62,178],45],leve:['M120 58V20Q120 14 127 14H170Q179 14 184 23L194 42V58Z','M138 21H168Q174 21 177 27L182 38H138Z','<path d="M24 49H130V57H24Z" fill="#2a2d33"/><path d="M22 36H116V50H22Z" fill="#8d949e"/>',[52,164],45],bus:['M8 58V17Q8 8 18 8H196Q206 8 208 18L212 44V58Z','M16 15H190Q198 15 200 22L203 36H16Z','',[50,66,172],46]};
const tpic=(s,col,l)=>{const b=TK[s],r=s=='leve'?11:13;return`<span class="pic ${l||''}" aria-hidden="true"><svg viewBox="0 0 220 84"><ellipse cx="110" cy="78" rx="98" ry="4" fill="#000" opacity=".22"/>${b[2]}<path d="${b[0]}" fill="${col}"/><path d="${b[0]}" fill="url(#hl)"/><path d="${b[1]}" fill="#20262e"/><path d="${b[1]}" fill="url(#gl)"/><rect x="${s=='leve'?185:s=='bus'?202:196}" y="${b[4]}" width="8" height="5" rx="2" fill="#fff3c4"/>${b[3].map(x=>`<circle cx="${x}" cy="61" r="${r+2}" fill="#0c0d0f"/>${whl(x,r)}`).join('')}</svg></span>`};
const whl=(x,r)=>`<circle cx="${x}" cy="62" r="${r}" fill="#17181b"/><circle cx="${x}" cy="62" r="${r*.64}" fill="#c9ced6"/>${[0,72,144,216,288].map(a=>`<rect x="${x-1.6}" y="${62-r*.6}" width="3.2" height="${r*.6}" fill="#6b717c" transform="rotate(${a} ${x} 62)"/>`).join('')}<circle cx="${x}" cy="62" r="${r*.16}" fill="#2a2d33"/>`;
const pic=(s0,col,l)=>{if(TK[s0])return tpic(s0,col,l);const s=s0,b=SH[s],t=/^(suv|suvc|suvg|pickup|jeep)$/.test(s),v=/van|furg/.test(s),r=s=='jeep'?18.5:t?17:s=='mini'?14:15,h=s=='hatch',m=s=='mini',x=h?58:m?66:50,z=h?160:m?153:168,hi=t||v||m,lx=h?183:m?167:195,rx=h?25:m?44:s=='jeep'?20:12,tr=s=='trator',op=/track|trator/.test(s),w=(x,y,r)=>`<g transform="translate(0 ${y-62})">${whl(x,r)}</g>`;return`<span class="pic ${l||''}" aria-hidden="true"><svg viewBox="0 0 220 84"><ellipse cx="110" cy="78" rx="${m?74:98}" ry="4" fill="#000" opacity=".22"/><path d="${b[0]}" fill="${col}"/><path d="${b[0]}" fill="url(#hl)"/><path d="${b[1]}" fill="#20262e"/><path d="${b[1]}" fill="url(#gl)"/>${op?'':`<path d="M${h||m?100:108} ${hi?34:40}V58" stroke="#000" stroke-opacity=".28" stroke-width="1.2"/><path d="M${rx+2} 53H${lx+11}" stroke="#fff" stroke-opacity=".25"/>`}${tr?'':`<rect x="${lx}" y="${/super|hyper|spider|race/.test(s)?51:s=='track'?54:s=='jeep'?38:46}" width="${s=='jeep'?8:11}" height="${s=='jeep'?7:4}" rx="2" fill="#fff3c4"/><rect x="${rx}" y="${hi?40:47}" width="6" height="5" rx="1.5" fill="#ff4a3d"/>`}${XT[s]||''}${tr?w(66,50,27)+w(166,61,16):`${s=='track'?'':`<circle cx="${x}" cy="61" r="${r+2.5}" fill="#0c0d0f"/><circle cx="${z}" cy="61" r="${r+2.5}" fill="#0c0d0f"/>`}${w(x,t?60.5:62,r)}${w(z,t?60.5:62,r)}`}</svg></span>`};
const L=RAW.split('\n').map((l,i)=>{const a=l.split('|'),y=a[3].split('-');return{id:a[0],nm:a[0],hp:+a[1],mo:a[2],y0:+y[0],y1:+y[1],p:+a[4],used:a[5]==='m',f:[...a[6]].map(x=>x==='a'?10:+x),sh:a[8],br:a[9],col:CO[i%10]}});
/* pontos: pela posição do carro na lista de preços (preços iguais, pontos iguais); o mais caro vale 60.000 */
const ps=L.map(c=>c.p).sort((a,b)=>a-b),pos=p=>{let lo=0,hi=ps.length;while(lo<hi){const m=(lo+hi)>>1;if(ps[m]<=p)lo=m+1;else hi=m}return lo};
for(const c of L)c.pt=Math.max(50,Math.round(60000*(pos(c.p)/L.length)**1.5/50)*50);
/* caminhões entram na mesma régua de preço dos carros, sem mexer nos pontos deles */
const nCar=L.length;
CAM.split('\n').forEach((l,i)=>{const a=l.split('|'),y=a[3].split('-'),p=+a[4];L.push({id:a[0],nm:a[0],hp:+a[1],mo:a[2],y0:+y[0],y1:+y[1],p,est:a[5].includes('e'),hc:a[5].includes('h'),f:[...a[6]].map(x=>x==='a'?10:+x),uso:USO[a[7]],sh:a[8],br:a[9],cam:true,col:CO[i%10],pt:Math.max(50,Math.round(60000*(pos(p)/nCar)**1.5/50)*50)})});
L.sort((a,b)=>a.pt-b.pt||a.p-b.p||a.nm.localeCompare(b.nm));
return{L,FE,FT,by:new Map(L.map(c=>[c.id,c])),pic};
})();
