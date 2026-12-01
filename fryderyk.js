/* Fryderyk – pomocnik, wersja 2026-12-01 07:53. Bez danych uczniów. */
(function () {
'use strict';
const BIB = {"wersja":1,"opis":"Biblioteka tematów lekcji instrumentu głównego. Bez danych uczniów. Poziom 1–12: 1–6 = SM I st., 7–12 = SM II st.","etapy":{"dz":{"nazwa":"SM I st. – cykl 6-letni (dziecięcy)","poziomy":[1,2,3,4,5,6]},"md":{"nazwa":"SM I st. – cykl 4-letni (młodzieżowy)","poziomy":[2,3,5,6]},"osm1":{"nazwa":"OSM I st. (do weryfikacji)","poziomy":[1,1,2,3,4,5,5,6]},"2st":{"nazwa":"SM II st.","poziomy":[7,8,9,10,11,12]},"osm2":{"nazwa":"OSM II st. (do weryfikacji)","poziomy":[7,8,9,10,11,12]}},"gamy":{"dur":["C","G","F","D","B","A","Es","E","As","H","Des","Fis","Ges","Cis","Ces"],"moll":["a","e","d","h","g","fis","c","cis","f","gis","b","dis","es","ais","as"],"znaki":[0,0,1,1,2,2,3,3,4,4,5,5,6,6,7,7],"maksZnakow":{"1":1,"2":2,"3":3,"4":4,"5":4,"6":5,"7":5,"8":6,"9":7,"10":7,"11":7,"12":7},"lekcjiNaGame":3,"co":{"gama":3,"etiuda":4}},"instrumenty":{"flet":{"rodzina":"deteDrewniane","wykryj":"\\bfle[tc]"},"obój":{"rodzina":"deteDrewniane","wykryj":"\\bobo[jóju]"},"klarnet":{"rodzina":"deteDrewniane","wykryj":"klarne[tc]"},"fagot":{"rodzina":"deteDrewniane","wykryj":"fago[tc]"},"saksofon":{"rodzina":"deteDrewniane","wykryj":"saksofon"},"trąbka":{"rodzina":"deteBlaszane","wykryj":"trąb[kc]"},"waltornia":{"rodzina":"deteBlaszane","wykryj":"waltorn"},"puzon":{"rodzina":"deteBlaszane","wykryj":"puzon"},"tuba":{"rodzina":"deteBlaszane","wykryj":"\\btub[aiey]"},"skrzypce":{"rodzina":"smyczkowe","wykryj":"skrzyp"},"altówka":{"rodzina":"smyczkowe","wykryj":"altów[kc]"},"wiolonczela":{"rodzina":"smyczkowe","wykryj":"wiolonczel"},"kontrabas":{"rodzina":"smyczkowe","wykryj":"kontrabas"},"fortepian":{"rodzina":"klawiszowe","wykryj":"fortepian"},"gitara":{"rodzina":"szarpane","wykryj":"gitar"},"harfa":{"rodzina":"szarpane","wykryj":"harf"},"akordeon":{"rodzina":"akordeon","wykryj":"akordeon"},"perkusja":{"rodzina":"perkusja","wykryj":"perkus"}},"rodziny":{"deteDrewniane":{"akompaniator":true,"gamy":true,"slownik":{"opracowanie":"opracowanie artykulacji i oddechów","dzwiek":"praca nad brzmieniem i jakością dźwięku","technika":"praca nad biegłością palcową"}},"deteBlaszane":{"akompaniator":true,"gamy":true,"slownik":{"opracowanie":"opracowanie artykulacji i oddechów","dzwiek":"praca nad brzmieniem i jakością dźwięku","technika":"praca nad elastycznością zadęcia i precyzją artykulacji"}},"smyczkowe":{"akompaniator":true,"gamy":true,"slownik":{"opracowanie":"opracowanie smyczkowania i palcowania","dzwiek":"praca nad prowadzeniem smyczka i jakością dźwięku","technika":"praca nad intonacją i zmianami pozycji"}},"klawiszowe":{"akompaniator":false,"gamy":true,"slownik":{"opracowanie":"opracowanie palcowania i pedalizacji","dzwiek":"praca nad jakością dźwięku i równowagą planów","technika":"praca nad biegłością i niezależnością rąk"}},"szarpane":{"akompaniator":false,"gamy":true,"slownik":{"opracowanie":"opracowanie palcowania i aplikatury","dzwiek":"praca nad jakością i barwą dźwięku","technika":"praca nad biegłością i koordynacją rąk"}},"akordeon":{"akompaniator":false,"gamy":true,"slownik":{"opracowanie":"opracowanie miechowania i palcowania","dzwiek":"praca nad prowadzeniem miecha i jakością dźwięku","technika":"praca nad biegłością i niezależnością rąk"}},"perkusja":{"akompaniator":true,"gamy":false,"slownik":{"opracowanie":"opracowanie pałkowania i dynamiki","dzwiek":"praca nad jakością i równością uderzenia","technika":"praca nad techniką pałek i koordynacją"}}},"segmenty":{"gama":[{"od":1,"do":2,"etap":0,"t":"Gama {gama} – nauka, ćwiczenie legato i non legato w wolnym tempie"},{"od":1,"do":2,"etap":1,"t":"Gama {gama}, trójdźwięk – ćwiczenie różnymi sposobami"},{"od":1,"do":2,"etap":2,"t":"Gama {gama}, trójdźwięk – utrwalenie"},{"od":3,"do":6,"etap":0,"t":"Gama {gama}, pasaże, D7 – nauka, sposoby ćwiczenia"},{"od":3,"do":6,"etap":1,"t":"Gama {gama}, pasaże, D7, tercje – ćwiczenie różnymi sposobami artykulacji"},{"od":3,"do":6,"etap":2,"t":"Gama {gama}, pasaże, D7 – utrwalenie, gra w szybszym tempie"},{"od":7,"do":12,"etap":0,"t":"Gama {gama}, pasaże, D7, czterodźwięk zmniejszony – nauka, sposoby ćwiczenia"},{"od":7,"do":12,"etap":1,"t":"Gama {gama}, pasaże, D7, czterodźwięk zmniejszony, interwały – ćwiczenie sposobami legato i non legato"},{"od":7,"do":12,"etap":2,"t":"Gama {gama}, pasaże, interwały – utrwalenie, ćwiczenie w szybszym tempie z metronomem"}],"gamaInne":[{"od":7,"do":12,"t":"Skale całotonowe i chromatyczna – sposoby ćwiczenia i realizacji, wprawki"},{"od":3,"do":12,"t":"Gamy – omówienie wymagań egzaminacyjnych, sposoby ćwiczenia i realizacji"}],"etiuda":[{"od":1,"do":12,"etap":0,"t":"{etiuda} – rozczytanie, praca nad tekstem"},{"od":1,"do":12,"etap":1,"t":"{etiuda} – praca nad tekstem c.d., ćwiczenie wybranych fragmentów różnymi sposobami"},{"od":1,"do":12,"etap":2,"t":"{etiuda} – {technika}, precyzja tekstu i artykulacji"},{"od":1,"do":12,"etap":3,"t":"{etiuda} – ćwiczenie z metronomem, dochodzenie do właściwego tempa"},{"od":1,"do":12,"etap":4,"t":"{etiuda} – powtórzenie, utrwalenie, opanowanie z pamięci"}],"utwor":[{"od":1,"do":3,"etap":0,"t":"{utwor} – nauka utworu: czytanie nut, liczenie rytmu, nauka fragmentami"},{"od":1,"do":3,"etap":1,"t":"{utwor} – nauka utworu c.d., {opracowanie}"},{"od":1,"do":3,"etap":2,"t":"{utwor} – utrwalenie tekstu, gra w równym pulsie"},{"od":1,"do":3,"etap":3,"t":"{utwor} – dynamika i charakter utworu"},{"od":1,"do":3,"etap":4,"t":"{utwor} – gra z pamięci, przygotowanie do występu"},{"od":4,"do":12,"etap":0,"t":"{utwor} – rozczytanie utworu, omówienie formy i charakteru, słuchanie nagrań"},{"od":4,"do":12,"etap":1,"t":"{utwor} – rozczytanie w wolnym tempie, {opracowanie}"},{"od":4,"do":12,"etap":2,"t":"{utwor} – praca nad tekstem, ćwiczenie wybranych fragmentów"},{"od":4,"do":12,"etap":3,"t":"{utwor} – praca nad tekstem c.d., utrwalenie, precyzja rytmiczna"},{"od":4,"do":12,"etap":4,"t":"{utwor} – ćwiczenie trudnych fragmentów różnymi sposobami rytmiczno-artykulacyjnymi, {technika}"},{"od":4,"do":12,"etap":5,"t":"{utwor} – praca nad precyzją pulsu i rytmu, ćwiczenie z metronomem, dochodzenie do tempa"},{"od":4,"do":12,"etap":6,"t":"{utwor} – kształtowanie frazy, różnicowanie dynamiki i artykulacji"},{"od":4,"do":12,"etap":7,"t":"{utwor} – {dzwiek}, kształtowanie barwy"},{"od":4,"do":12,"etap":8,"t":"{utwor} – opanowanie formy utworu, praca nad interpretacją i stylem"},{"od":4,"do":12,"etap":9,"t":"{utwor} – opanowanie gry z pamięci, utrwalenie"},{"od":4,"do":12,"etap":10,"t":"{utwor} – gra całości, przygotowanie do występu, praca nad koncentracją"}],"akompaniator":[{"od":1,"do":12,"t":"Praca z akompaniatorem – {utwor}, opanowanie formy utworu, precyzja intonacji, pulsu i artykulacji"},{"od":1,"do":12,"t":"Praca z akompaniatorem – {utwor}, doskonalenie zgrania z fortepianem, precyzja rytmu i pulsu"}]},"wspolne":[{"od":1,"do":12,"kiedy":"wrzesien","t":"Uroczyste rozpoczęcie roku szkolnego."},{"od":1,"do":12,"kiedy":"wrzesien","t":"Spotkanie organizacyjne. Ustalenie planu zajęć. Omówienie wymagań programowych i systemu oceniania oraz planowanych terminów występów i przesłuchań."},{"od":1,"do":12,"kiedy":"wrzesien","t":"Omówienie propozycji repertuarowych, wybór programu do realizacji."},{"od":1,"do":12,"kiedy":"styczen","t":"Przygotowanie do przesłuchania śródrocznego – gra programu w całości."},{"od":1,"do":12,"kiedy":"luty","t":"Omówienie przesłuchania i klasyfikacji śródrocznej. Ustalenie planu pracy na II półrocze."},{"od":1,"do":12,"kiedy":"maj","t":"Przygotowanie do egzaminu promocyjnego – gra programu w całości, próba estradowa."},{"od":1,"do":12,"kiedy":"czerwiec","t":"Podsumowanie pracy w roku szkolnym. Omówienie repertuaru na kolejny rok."},{"od":1,"do":12,"t":"Popis klasowy – przygotowanie, próba estradowa."},{"od":1,"do":12,"t":"Czytanie a vista – ćwiczenie na łatwych utworach."},{"od":1,"do":12,"t":"Gra w duecie z nauczycielem – ćwiczenie umiejętności gry zespołowej."},{"od":1,"do":12,"t":"Słuchanie i analiza nagrań wybranych wykonawców."},{"od":4,"do":12,"t":"Przygotowanie do konkursu – praca nad programem konkursowym."},{"od":6,"do":6,"t":"Przygotowanie do egzaminu końcowego – gra programu w całości."},{"od":12,"do":12,"t":"Przygotowanie do egzaminu dyplomowego – gra programu w całości z akompaniatorem."}],"praca_nad_utworem":["Rozczytanie nowego utworu – analiza tonacji, metrum i budowy formalnej","Praca nad czystością intonacji w przebiegach melodycznych","Stabilizacja pulsu i rytmu – praca z metronomem","Kształtowanie frazy, planowanie kulminacji","Różnicowanie dynamiki i barwy dźwięku","Realizacja oznaczeń agogicznych i artykulacyjnych","Wyodrębnienie i wyćwiczenie miejsc trudnych technicznie","Praca nad pamięcią muzyczną – analiza formy","Czytanie a vista – wyprzedzanie wzrokiem","Próba z akompaniatorem – zgranie z fortepianem","Przygotowanie do występu – próba estradowa, opanowanie tremy","Omówienie występu na przesłuchaniu, egzaminie lub popisie"],"technika":{"_opis":"Tematy techniczne: instrument → zakres poziomów 'od-do' (1–6 = SM I st., 7–12 = SM II st.) → lista. Źródło: programy nauczania, opracowanie własne + Gemini (poprawione).","flet":{"1-2":["Prawidłowa postawa i punkty podparcia fletu (broda, palec wskazujący lewej ręki, kciuk prawej ręki)","Kształtowanie zadęcia na główce fletu – kierunek i skupienie strumienia powietrza","Ćwiczenia oddechowe – oddech przeponowo-żebrowy, podparcie oddechowe","Wydobycie pierwszych dźwięków w I oktawie, podstawowe chwyty lewej i prawej ręki","Atak dźwięku językiem (sylaba „tu”) – artykulacja non legato i legato","Pielęgnacja instrumentu – składanie, czyszczenie i przechowywanie fletu","Długie dźwięki – praca nad równością i jakością dźwięku","Nauka aplikatury nowych dźwięków, ćwiczenia w czytaniu nut"],"2-3":["Przejście do II oktawy – przedęcia, zmiana kąta zadęcia i napięcia warg","Wyrównanie barwy i intonacji między I a II oktawą","Płynne przejście przez dźwięki c2–d2 – synchronizacja palców","Wprowadzenie staccato pojedynczego i portato"],"3-6":["Ćwiczenia na długich dźwiękach, praca nad brzmieniem w dolnym i środkowym rejestrze","Ćwiczenie przedęć, praca nad elastycznością zadęcia i zmianą rejestrów","Rozszerzanie skali w III oktawę – aplikatura, intonacja i dynamika piano","Chwyty pomocnicze i trylowe","Crescendo i diminuendo na długich dźwiękach z kontrolą intonacji","Artykulacja – legato, staccato, łączenie różnych artykulacji, wprawki","Gama chromatyczna – aplikatura i równość przebiegów"],"4-8":["Wprowadzenie podwójnego staccato (sylaby „tu-ku”) – ćwiczenia w wolnym tempie","Podstawy wibracji przeponowej jako środka ekspresji"],"5-6":["Rozszerzenie skali do c4 – czystość intonacji w skrajnych rejestrach","Wprowadzenie potrójnego staccato (sylaby „tu-ku-tu”)","Ornamentyka i artykulacja w sonatach barokowych","Świadome operowanie wibracją i barwą dźwięku – otwarcie gardła, rezonans"],"4-12":["Doskonalenie techniki oddechu – ćwiczenia na długich dźwiękach","Ćwiczenia kontrolujące poprawną postawę i swobodę aparatu gry"],"7-12":["Podwójne i potrójne staccato we wszystkich rejestrach – ćwiczenia w różnych tempach","Biegłość palcowa we wszystkich gamach durowych, molowych, chromatycznej i całotonowych","Flażolety – praca nad elastycznością zadęcia","Wyrównanie brzmienia w całej skali instrumentu, pochody chromatyczne","Ćwiczenia intonacyjne z dźwiękiem burdonowym i stroikiem","Praca nad techniką wibracji, różnicowanie wibracji w zależności od stylu","Stylistyka barokowa i klasyczna – wykonawstwo historyczne, ornamentyka","Studium partii orkiestrowych – wybrane sola"],"8-12":["Współczesne techniki wykonawcze – frullato, jet whistle, key clicks, glissando, multifonia","Gra na flecie piccolo – wprowadzenie, praca nad zadęciem i intonacją"]},"obój":{"1-2":["Prawidłowa postawa, ułożenie rąk i wyważenie instrumentu","Kształtowanie zadęcia na podwójnym stroiku, podparcie oddechowe","Gospodarowanie powietrzem – wydech nadmiaru powietrza przed wdechem","Chwyty w I oktawie, przejście na klapę oktawową","Atak dźwięku językiem na stroik – non legato, legato, staccato"],"3-4":["Rozszerzenie skali w dół (do b/h) i w górę (do d3/e3)","Klapy alternatywne (lewe F, lewe Es) i klapa półotwarta","Korekta intonacji głębokością włożenia stroika i ciśnieniem powietrza","Wprowadzenie wibracji przeponowej, kształtowanie kantyleny"],"5-6":["Stabilność dźwięku i intonacji w wysokim rejestrze (do f3/g3)","Pielęgnacja, czyszczenie i drobna korekta stroika","Biegłość palcowa w trudnych połączeniach klap – małe palce obu rąk","Ornamentyka barokowa i klasyczna w sonatach i koncertach"],"7-12":["Samodzielne wykonywanie i skrobanie stroików – dopasowanie do zadęcia","Podwójne staccato i frullato, praca nad wytrzymałością warg","Współczesne techniki – multifonia, ćwierćtony, oddech permanentny","Studium partii orkiestrowych – sola symfoniczne, podawanie stroju orkiestrze","Gra na rożku angielskim – wprowadzenie"]},"klarnet":{"1-1":["Prawidłowa postawa, trzymanie instrumentu, oparcie na prawym kciuku","Kształtowanie zadęcia na pojedynczym stroiku, stabilne podparcie oddechowe","Rejestr niski (chalumeau) – szczelne zakrywanie otworów palcami","Atak dźwięku językiem (non legato, legato), wyrównanie barwy dźwięku","Pielęgnacja instrumentu, zakładanie stroika i ligatury"],"2-2":["Przekraczanie progu rejestrowego – klapa duodecymowa, przejście chalumeau–clarino","Płynne łączenie dźwięków na przejściu a1–h1","Wprowadzenie staccato i portato"],"3-4":["Rozszerzenie skali w rejestr altissimo (c3–g3)","Chwyty pomocnicze i alternatywne – małe palce lewej i prawej ręki","Intonacja i barwa w skrajnych dynamikach – subtone w pianissimo, pełne forte","Szybkość i lekkość pojedynczego staccato"],"5-6":["Gama chromatyczna w pełnej skali instrumentu","Dobór i korekta stroików – wpływ twardości stroika na barwę i artykulację","Repertuar klasyczny i romantyczny – artykulacja i frazowanie"],"7-12":["Biegłość w rejestrze altissimo (do c4) – precyzja chwytów i intonacji","Techniki współczesne – glissando, frullato, multifonia, slap, oddech permanentny","Transpozycja a vista – klarnet in A i in B","Studium partii orkiestrowych, wprowadzenie do gry na klarnecie basowym lub Es"]},"fagot":{"1-2":["Prawidłowa postawa i wyważenie instrumentu (pasek, podpórka)","Kształtowanie zadęcia na podwójnym stroiku, głębokie podparcie oddechowe","Zakrywanie otworów, klapy kciukowe lewej i prawej ręki","Skala w rejestrze niskim i średnim, czytanie nut w kluczu basowym","Atak dźwięku językiem – non legato, legato, staccato"],"3-4":["Technika półotworu (half-hole) i klapy rejestrowe","Rozszerzenie skali w dół (do B1) i w górę (do g1/a1)","Czytanie nut w kluczu tenorowym","Wibracja przeponowa, śpiewność frazy kantylenowej"],"5-6":["Koordynacja kciuków w szybkich przebiegach","Wprowadzenie podwójnego staccato, artykulacja w skokach interwałowych","Pielęgnacja i dopasowanie stroika fagotowego","Stylistyka koncertów i sonat barokowych i klasycznych"],"7-12":["Wysoki rejestr (do e2/f2) – chwyty, klucz wiolinowy","Samodzielne wykonywanie i korekta stroików","Techniki współczesne – frullato, multifonia, mikrointerwały, oddech permanentny","Studium partii orkiestrowych, wprowadzenie do gry na kontrafagocie"]},"saksofon":{"1-2":["Prawidłowa postawa, regulacja paska, trzymanie instrumentu","Zakładanie stroika i ligatury, pielęgnacja instrumentu","Kształtowanie zadęcia, podparcie oddechowe","Atak dźwięku językiem – non legato, legato","Skala w rejestrze dolnym i środkowym, klapa oktawowa"],"3-6":["Wyrównanie brzmienia między rejestrami, dźwięki najniższe (b–c1)","Klapy boczne i chwyty alternatywne","Korekta intonacji zadęciem","Staccato pojedyncze – szybkość i lekkość","Wprowadzenie wibracji szczękowej","Dynamika – kontrola dźwięku w piano i forte"],"7-12":["Rejestr altissimo – chwyty i kontrola zadęcia","Podwójne staccato","Techniki współczesne – slap, frullato, multifonia, growl, subtone","Stylistyka klasyczna i jazzowa – różnice w artykulacji i brzmieniu","Gra na innych saksofonach z rodziny (sopranowy, tenorowy, barytonowy)"]},"trąbka":{"1-1":["Prawidłowa postawa, trzymanie instrumentu, swoboda obręczy barkowej","Oddech przeponowy, ćwiczenia na ustniku (buzzing)","Wydobycie dźwięków naturalnych bez dociskania ustnika","Podstawowa skala i kombinacje wentyli","Atak dźwięku sylabą „tu”, łączenie dźwięków"],"2-2":["Przedęcia (lip slurs) – przejścia między alikwotami bez języka","Rozszerzenie skali w dół i w górę","Korekta intonacji krąglikami 1. i 3. wentyla","Wprowadzenie staccato i marcato"],"3-4":["Wytrzymałość zadęcia – planowanie odpoczynku","Rozszerzenie skali w górę ze swobodnym przepływem powietrza","Gra z tłumikami – barwa i korekta intonacji","Gama chromatyczna"],"5-6":["Wprowadzenie podwójnego i potrójnego staccato","Skala do b2/h2 w różnych dynamikach","Kantylena – prowadzenie długiej frazy bez utraty jakości dźwięku"],"7-12":["Podwójne i potrójne staccato w szybkich przebiegach","Wysoki rejestr – stabilność zadęcia i nośność dźwięku","Transpozycja a vista (stroje C, D, Es, F, A)","Gra na trąbce piccolo i flugelhornie – wprowadzenie","Studium partii orkiestrowych – fanfary, sygnały, sola"]},"waltornia":{"1-2":["Prawidłowa postawa, ułożenie prawej ręki w czarze, podparcie instrumentu","Oddech przeponowy, zadęcie na ustniku (buzzing)","Trafianie w alikwoty – słuchowe wyobrażenie dźwięku przed atakiem","Podstawowa skala i kombinacje wentyli","Atak dźwięku (non legato, legato), przedęcia wargowe"],"3-4":["Wentyl kciukowy – strój F i B w waltorni podwójnej","Korekta intonacji ułożeniem prawej ręki w czarze","Rozszerzenie skali, elastyczność zadęcia","Staccato, marcato, gra kantylenowa"],"5-6":["Dźwięki kryte (gestopft) – zamknięcie czary i korekta chwytów","Podstawy transpozycji – strój Es i C","Wprowadzenie podwójnego staccato, kondycja zadęcia","Artykulacja klasyczna w koncertach W. A. Mozarta"],"7-12":["Transpozycja a vista we wszystkich strojach orkiestrowych","Klucz basowy (stary i nowy zapis), niski rejestr","Techniki – cuivré, glissando po alikwotach, tryle wargowe, frullato","Studium partii orkiestrowych – sola symfoniczne i operowe, gra w sekcji"]},"puzon":{"1-2":["Prawidłowa postawa, wyważenie instrumentu, swoboda prawego nadgarstka","Oddech przeponowy, zadęcie na ustniku (buzzing)","Siedem pozycji suwaka – słuchowa kontrola intonacji","Koordynacja ruchu suwaka z atakiem języka","Klucz basowy, podstawowa skala"],"3-4":["Legato suwakowe – miękki atak sylabą „du”","Pozycje alternatywne – skracanie drogi suwaka","Rozszerzenie skali w dół i w górę","Staccato, marcato, gra z tłumikiem"],"5-6":["Kwartwentyl – pozycje skrócone","Wprowadzenie podwójnego staccato, glissando jako środek wyrazu","Klucz tenorowy","Nośność i szlachetność brzmienia w kantylenie i forte"],"7-12":["Wysoki rejestr, klucz altowy, puzon altowy – wprowadzenie","Puzon basowy – dźwięki pedałowe, wentyle","Techniki współczesne – frullato, multifonia, wah-wah","Studium partii orkiestrowych – chorały, sola, intonacja w sekcji"]},"tuba":{"1-2":["Prawidłowa postawa, ustawienie i podparcie instrumentu","Głęboki oddech przeponowy – gospodarowanie dużą ilością powietrza","Zadęcie na dużym ustniku (buzzing), stabilne alikwoty","Podstawowa skala w kluczu basowym, kombinacje wentyli","Atak dźwięku sylabą „to/tu” – non legato, legato"],"3-4":["4. wentyl i krągliki – korekta intonacji w niskim rejestrze","Rozszerzenie skali w rejestr pedałowy i w górę","Staccato i marcato – precyzja ataku","Kondycja oddechowa – planowanie oddechów w utworze"],"5-6":["Wprowadzenie podwójnego staccato, biegłość w pasażach","Różnicowanie barwy – od fundamentu basowego do kantyleny","Gama chromatyczna"],"7-12":["Biegłość we wszystkich rejestrach","Tuba basowa (F/Es) i kontrabasowa (C/B) – dostosowanie zadęcia i chwytów","Techniki współczesne – frullato, multifonia","Studium partii orkiestrowych – fundament sekcji blaszanej, sola"]},"skrzypce":{"1-1":["Prawidłowa postawa, ułożenie skrzypiec na obojczyku","Trzymanie smyczka – ułożenie palców, rozluźnienie prawej ręki","Prowadzenie smyczka na pustych strunach – punkt styku, prosty tor","Zmiana strun i kierunku smyczka przy żabce i przy szpicu","Ustawienie lewej ręki, stawianie palców w I pozycji","Détaché i podział smyczka (cały, połowa, środek)","Wprowadzenie legato (2 i 4 dźwięki na smyczek)","Pizzicato prawą ręką"],"2-2":["Układy palców w I pozycji – półtony między palcami","Staccato i portato","Podział smyczka w rytmach punktowanych i synkopach","Jakość i nośność dźwięku – prędkość i nacisk smyczka","Proste dwudźwięki z pustą struną"],"3-3":["Wprowadzenie III pozycji – orientacja na gryfie, intonacja","Zmiana pozycji I–III z dźwiękiem pośrednim","Ćwiczenia przygotowujące do wibracji","Wprowadzenie martelé","Przednutki krótkie i długie w utworach klasycznych"],"4-4":["Wprowadzenie II pozycji, łączenie pozycji I–II–III","Podstawy spiccato w środku smyczka","Ciągłość wibracji w legato","Dwudźwięki w I pozycji (tercje, seksty)","Flażolety naturalne"],"5-6":["Pozycje IV i V – wysokie rejestry gryfu","Gamy i pasaże trzyoktawowe – planowanie zmian pozycji","Gamy w dwudźwiękach (tercje, seksty, oktawy) w wolnym tempie","Polifonia w utworach barokowych – prowadzenie dwóch głosów","Różnicowanie smyczkowań – spiccato, martelé, legato kantylenowe","Akordy trzy- i czterodźwiękowe – łamanie akordów","Wibracja jako środek ekspresji – amplituda i częstotliwość"],"7-8":["Pozycje wysokie (VI–IX), orientacja na końcu podstrunnicy","Smyczkowania wirtuozowskie – sautillé, staccato lotne","Oktawy palcowane, decymy, pasaże wielooktawowe","Flażolety sztuczne","Barwa dźwięku – sul tasto, sul ponticello"],"9-12":["Polifonia J. S. Bacha – sonaty i partity, prowadzenie głosów","Ricochet w etiudach i kaprysach","Różnicowanie wibracji i artykulacji w zależności od stylu","Studium partii orkiestrowych – smyczkowanie i intonacja w grupie"],"11-12":["Kadencja koncertu – budowa formy, wirtuozeria","Techniki współczesne muzyki XX i XXI wieku"]},"altówka":{"1-2":["Prawidłowa postawa z uwzględnieniem wielkości altówki","Ułożenie lewej ręki i rozstaw palców w I pozycji","Wydobycie pełnego dźwięku na strunach C i G – oparcie smyczka","Czytanie nut w kluczu altowym","Détaché, legato, staccato, punkt styku"],"3-4":["Wprowadzenie III i II pozycji","Podstawy wibracji","Martelé i spiccato – dobór miejsca na smyczku","Czytanie nut w kluczu wiolinowym","Dwudźwięki (tercje, seksty), gamy dwuoktawowe ze zmianą pozycji"],"5-6":["Pozycje IV–V, łączenie klucza altowego i wiolinowego","Gamy trzyoktawowe, gamy w dwudźwiękach","Polifonia barokowa – prowadzenie głosów i akordy","Nośność brzmienia w rejestrze niskim i środkowym"],"7-12":["Pozycje wysokie, ułożenie kciuka","Sautillé, ricochet, staccato","Suity wiolonczelowe J. S. Bacha w transkrypcji – arpeggia, akordy, frazowanie","Studium partii orkiestrowych","Forma koncertu i sonaty romantycznej"]},"wiolonczela":{"1-1":["Prawidłowa postawa, regulacja nóżki, oparcie instrumentu","Trzymanie smyczka, rozluźnienie prawego barku","Prowadzenie smyczka na pustych strunach – płaszczyzny strun","Ustawienie lewej ręki w I pozycji – kciuk i palce","Détaché, legato, pizzicato"],"2-2":["Układ rozszerzony lewej ręki","Półpozycja – orientacja na gryfie, intonacja","Ciężar i prędkość smyczka na strunach C i G","Staccato, portato, rytmy punktowane"],"3-3":["Wprowadzenie IV pozycji","Zmiana pozycji I–IV – ruch ramienia, precyzja","Wprowadzenie II i III pozycji","Podstawy wibracji","Martelé, początki spiccato"],"4-4":["Pozycje przejściowe (V–VII)","Czytanie nut w kluczu tenorowym","Flażolety naturalne","Dwudźwięki (tercje, seksty, oktawy)","Wibracja w kantylenie"],"5-6":["Wprowadzenie pozycji kciukowej","Gamy trzyoktawowe, gamy w dwudźwiękach","Suity J. S. Bacha – prowadzenie głosów, łamanie akordów","Czytanie nut w kluczu wiolinowym"],"7-12":["Pozycja kciukowa – skoki, oktawy, pasaże czterooktawowe","Sautillé, ricochet, szybkie spiccato","Flażolety sztuczne, dwudźwięki w wysokich pozycjach","Interpretacja Suit J. S. Bacha – artykulacja, retoryka barokowa","Studium partii orkiestrowych – unisono grupy, sola"]},"kontrabas":{"1-2":["Prawidłowa postawa (stojąca lub na stołku), regulacja nóżki","Trzymanie smyczka (chwyt francuski lub niemiecki), ciężar ręki na strunie","Czysty dźwięk na pustych strunach – punkt styku","Lewa ręka w półpozycji i I pozycji – palcowanie 1–2–4","Pizzicato"],"3-4":["Pozycje II, II½, III, III½","Zmiana pozycji – ruch ramienia, intonacja","Wprowadzenie IV pozycji","Détaché, legato, staccato, martelé","Podstawy wibracji, śpiewna fraza"],"5-6":["Pozycje przejściowe (V–VII)","Wprowadzenie pozycji kciukowej","Flażolety naturalne","Spiccato na grubych strunach","Klucz tenorowy i wiolinowy"],"7-12":["Pozycja kciukowa – wysokie rejestry","Dwudźwięki, akordy, flażolety sztuczne","Szybkie przebiegi détaché w niskim rejestrze","Studium partii orkiestrowych – recytatywy, sola","Strój solowy – koncerty i sonaty"]},"fortepian":{"1-2":["Prawidłowa postawa przy instrumencie, wysokość siedzenia","Swobodny aparat gry – rozluźnienie ramion i nadgarstków","Ułożenie ręki i palców, wydobycie dźwięku ciężarem ręki","Orientacja na klawiaturze, czytanie nut w kluczu wiolinowym i basowym","Non legato, legato, staccato","Gra rękami osobno i razem – koordynacja"],"3-4":["Podkładanie kciuka – płynność przebiegów gamowych","Akordy i pasaże – rozluźnienie przy szerokich rozpiętościach","Wprowadzenie pedału prawego – pedalizacja synkopowana","Polifonia – prowadzenie dwóch głosów","Dynamika i równowaga między melodią a akompaniamentem","Kadencja T–S–D–T w tonacjach gam"],"5-6":["Gamy w ruchu równoległym i przeciwnym, gamy w tercjach i decymach","Oktawy – swoboda nadgarstka","Tryle i ozdobniki w muzyce barokowej i klasycznej","Polifonia trzygłosowa – inwencje i sinfonie","Pedalizacja w muzyce romantycznej"],"7-12":["Biegłość w gamach, pasażach i arpeggiach we wszystkich tonacjach","Technika oktawowa i akordowa w szybkich tempach","Polifonia – preludia i fugi J. S. Bacha","Różnicowanie artykulacji i pedalizacji w zależności od stylu","Technika pedału lewego i środkowego","Kształtowanie formy sonatowej, cyklu wariacyjnego","Kameralistyka – gra w duecie i z innymi instrumentami"]},"gitara":{"1-2":["Prawidłowa postawa, podnóżek lub podpórka, trzymanie gitary","Ułożenie prawej ręki, uderzenie tirando i apoyando","Ułożenie lewej ręki, dociskanie strun","Gra na pustych strunach, nauka dźwięków w I pozycji","Pielęgnacja instrumentu, strojenie gitary"],"3-4":["Arpeggia – niezależność palców prawej ręki","Wprowadzenie barré (małe i duże)","Zmiany pozycji – nauka dźwięków w pozycjach II–V","Legato lewej ręki – wiązania wstępujące i zstępujące","Flażolety naturalne","Różnicowanie dynamiki i barwy (sul tasto, sul ponticello)"],"5-6":["Pozycje wysokie, orientacja na gryfie","Tremolo prawej ręki","Polifonia – prowadzenie głosów","Ozdobniki – tryle, mordenty","Flażolety sztuczne"],"7-12":["Biegłość w gamach i arpeggiach w całej skali gryfu","Rasgueado i techniki hiszpańskie","Transkrypcje muzyki barokowej – lutnia, vihuela","Techniki współczesne – efekty perkusyjne, pizzicato Bartóka","Gra w zespole gitarowym i kameralnym"]},"harfa":{"1-2":["Prawidłowa postawa, oparcie harfy o ramię, ułożenie rąk","Wydobycie dźwięku – domykanie palców do wnętrza dłoni","Orientacja na strunach (struny C i F), palcowanie 1–2–3–4","Tłumienie strun"],"3-4":["Pasaże i arpeggia – podkładanie kciuka, przekładanie palców","Haczyki lub pedały – zmiana tonacji","Glissando – dobór palca, zatrzymanie dźwięku","Niezależność rąk – melodia i akompaniament"],"5-6":["Flażolety pojedyncze i podwójne","Planowanie i zapisywanie zmian pedałowych","Szybkie przebiegi akordowe, tryle","Czystość brzmienia w rejestrze basowym"],"7-12":["Zaawansowana technika pedałowa – modulacje, enharmonia","Efekty sonorystyczne – près de la table, étouffé, glissanda wielodźwiękowe","Repertuar solowy – sonaty, fantazje, transkrypcje","Studium partii orkiestrowych – kadencje harfowe"]},"akordeon":{"1-2":["Prawidłowa postawa, regulacja pasów","Prowadzenie miecha – zmiana kierunku miecha bez przerwy w dźwięku","Ułożenie prawej ręki na klawiaturze, palcowanie","Lewa ręka – basy i akordy (system standardowy)","Koordynacja obu rąk i miecha"],"3-4":["Dynamika uzyskiwana miechem – crescendo, diminuendo","Rejestry – zmiana barwy dźwięku","Artykulacja miechem i palcami","Polifonia – prowadzenie dwóch głosów","Wprowadzenie basów melodycznych (konwertor)"],"5-6":["Tremolo miechowe (bellow shake)","Biegłość w gamach i pasażach na basach melodycznych","Polifonia trzygłosowa","Planowanie zmian miecha w formie utworu"],"7-12":["Zaawansowane techniki miecha – ricochet, tremolo trzy- i czterodźwiękowe","Transkrypcje muzyki barokowej – polifonia J. S. Bacha","Techniki współczesne i efekty sonorystyczne","Gra w zespole kameralnym"]},"perkusja":{"1-1":["Werbel: postawa i chwyt pałek (symetryczny)","Werbel: uderzenia pojedyncze i podwójne – kontrola odbicia","Dzwonki/ksylofon: uderzenia pojedyncze, orientacja na klawiaturze","Realizacja prostych rytmów w stałym pulsie"],"2-2":["Werbel: rudymenty – paradiddle, flam","Werbel: tremolo otwarte i zamknięte","Sztabki: gamy jedno- i dwuoktawowe","Instrumenty drobne: trójkąt, tamburyn, talerz zawieszony"],"3-4":["Kotły: postawa, miejsce uderzenia, tłumienie, strojenie kwarty i kwinty","Marimba/wibrafon: wprowadzenie gry czterema pałkami","Wibrafon: pedałowanie i tłumienie","Werbel: łączenie rudymentów, dynamika i akcenty"],"5-6":["Kotły: gra na 3–4 kotłach, krzyżowanie rąk, tremolo, przestrajanie","Marimba: technika czteropałkowa – rotacje","Werbel: drag, ruff, tremolo metryczne","Talerze orkiestrowe, bęben wielki, kastaniety"],"7-12":["Marimba/wibrafon: literatura solowa, prowadzenie czterech głosów","Kotły: przestrajanie na kotłach pedałowych, dobór pałek","Multiperkusja: ustawienie zestawu, koordynacja ruchów","Studium partii orkiestrowych – werbel, kotły, ksylofon, dzwonki"]}}};
// Generator tematów lekcji z biblioteki (biblioteka/tematy.json).
// Czysta logika: działa w przeglądarce (panel) i w Node (podgląd/testy). Nic nie zapisuje.

const RZYMSKIE = { I: 1, II: 2, III: 3, IV: 4, V: 5, VI: 6, VII: 7, VIII: 8 };

function wykryjInstrument(bib, nazwaPrzedmiotu) {
  const s = (nazwaPrzedmiotu || '').toLowerCase();
  for (const [nazwa, d] of Object.entries(bib.instrumenty)) {
    if (new RegExp(d.wykryj, 'i').test(s)) return nazwa;
  }
  return null;
}

// "III II st. (III2st)" → {etap:'2st', klasa:3}; "II md" → md; "IV dz" → dz.
function wykryjKlase(bib, nazwaKlasy) {
  const s = (nazwaKlasy || '').trim();
  const m = s.match(/^(VIII|VII|VI|IV|V|III|II|I)\b\s*(.*)$/);
  if (!m) return null;
  const klasa = RZYMSKIE[m[1]];
  const reszta = m[2].toLowerCase();
  let etap = null;
  if (/\bmd\b|c\.?\s*4/.test(reszta) && !/ii\s*st/.test(reszta)) etap = 'md';
  else if (/\bdz\b|c\.?\s*6/.test(reszta) && !/ii\s*st/.test(reszta)) etap = 'dz';
  else if (/osm/.test(reszta)) etap = /ii\s*st/.test(reszta) ? 'osm2' : 'osm1';
  else if (/ii\s*st|2\s*st/.test(reszta)) etap = '2st';
  else if (/\bi\s*st|1\s*st/.test(reszta)) etap = 'dz';
  if (!etap) return { klasa, etap: null, poziom: null };
  const poziomy = bib.etapy[etap].poziomy;
  return { klasa, etap, poziom: poziomy[Math.min(klasa, poziomy.length) - 1] };
}

const pasuje = (x, poziom) => poziom >= x.od && poziom <= x.do;

// Tematy techniczne instrumentu na poziomie (bib.technika: { instrument: { "od-do": [tematy] } }).
// przesuniecie: nauczyciel może wybrać klasę niższą/wyższą (np. -1, +1).
function technika(bib, instrument, poziom) {
  const wynik = [];
  for (const [zakres, lista] of Object.entries(bib.technika?.[instrument] || {})) {
    const [od, doo] = zakres.split('-').map(Number);
    if (poziom >= od && poziom <= doo) wynik.push(...lista);
  }
  return wynik;
}

function slownik(bib, instrument) {
  const d = bib.instrumenty[instrument];
  const r = d ? bib.rodziny[d.rodzina] : null;
  return { ...(r?.slownik || {}), ...(d?.slownik || {}) };
}

// Gamy dozwolone na poziomie, na przemian dur i równoległa moll: C-dur, a-moll, G-dur, e-moll…
function gamy(bib, poziom) {
  const g = bib.gamy, maks = g.maksZnakow[String(poziom)] ?? 7, wynik = [];
  g.dur.forEach((d, i) => {
    if (g.znaki[i] <= maks) wynik.push(`${d}-dur`, `${g.moll[i]}-moll`);
  });
  return wynik;
}

const wypelnij = (t, slow, wart) =>
  t.replace(/\{(\w+)\}/g, (_, k) => wart[k] ?? slow[k] ?? `{${k}}`);
const zWielkiej = (s) => s.charAt(0).toUpperCase() + s.slice(1);

function etapy(lista, poziom) {
  const e = lista.filter((x) => pasuje(x, poziom));
  return e.sort((a, b) => a.etap - b.etap);
}

// Pozycja z listy dla lekcji i: każda pozycja trwa `co` lekcji (bloki po kolei).
// przesuniecie = ile lekcji pierwszej pozycji już było wcześniej (z historii).
function blok(i, co, przesuniecie = 0) {
  const p = i + przesuniecie;
  return { nr: Math.floor(p / co), ulamek: co <= 1 ? 1 : (p % co) / (co - 1) };
}
const naEtap = (lista, ulamek) => lista[Math.round(ulamek * (lista.length - 1))];

// Lista pozycji [{nazwa, lekcji}] (gamy / etiudy): która pozycja i na jakim etapie jest lekcja i.
// juz0 = ile lekcji pierwszej pozycji było JUŻ przed tym okresem (etap startuje dalej).
function wSekwencji(lista, i, juz0 = 0) {
  let p = i + juz0;
  for (const [k, x] of lista.entries()) {
    const n = Math.max(1, (Number(x.lekcji) || 1) + (k === 0 ? juz0 : 0));
    if (p < n) return { nazwa: x.nazwa, ulamek: n <= 1 ? 1 : p / (n - 1) };
    p -= n;
  }
  return null;
}
const pozycje = (lista, co) => (lista || [])
  .map((x) => (typeof x === 'string' ? { nazwa: x, lekcji: co } : x))
  .filter((x) => x?.nazwa?.trim());

// Plan N lekcji: [{ temat, czesci, gama, etiuda, utwor }]. Na każdej lekcji: gama + etiuda + utwór.
// o: { instrument, poziom, liczba, gamy[], etiudy[], utwory[], co:{gama,etiuda,utwor}, juz:{gama,etiuda,utwor} }
//  - gamy/etiudy/utwory: listy z pola tekstowego (podpowiedziane z historii, nauczyciel może zmienić),
//  - co: ile kolejnych lekcji na jedną gamę / etiudę (domyślnie 3 / 4); utwory idą równolegle,
//  - juz: ile lekcji z bieżącą gamą/etiudą już było; juz.utwory = {utwór: liczba lekcji} (z historii).
function planLekcji(bib, o) {
  const { instrument, poziom, liczba } = o;
  const slow = slownik(bib, instrument);
  const rodzina = bib.rodziny[bib.instrumenty[instrument]?.rodzina] || {};
  const seg = bib.segmenty;
  const etGama = etapy(seg.gama, poziom), etEt = etapy(seg.etiuda, poziom), etUtw = etapy(seg.utwor, poziom);
  const tech = technika(bib, instrument, poziom);
  const juz = o.juz || {};
  const co = { gama: bib.gamy.co.gama, etiuda: bib.gamy.co.etiuda, ...(o.co || {}) };

  // gamy/etiudy: [{nazwa, lekcji}] albo same nazwy (wtedy po `co` lekcji)
  const listaGam = rodzina.gamy === false ? [] : pozycje(o.gamy, co.gama);
  // za mało gam → kolejne z koła kwintowego dla poziomu
  if (rodzina.gamy !== false) {
    const suma = () => listaGam.reduce((a, x) => a + (Number(x.lekcji) || 1), 0);
    while (suma() < liczba) listaGam.push({ nazwa: nastepnaGama(bib, poziom, listaGam.at(-1)?.nazwa), lekcji: co.gama });
  }
  const etiudy = pozycje(o.etiudy, co.etiuda);
  const utwory = o.utwory?.length ? o.utwory : ['Utwór dowolny'];
  // utwory idą równolegle (na zmianę, jak w historii nauczyciela); każdy przesuwa się od swojego
  // bieżącego etapu (z historii) w stronę przygotowania do występu, max o kilka etapów na lekcję
  const wzmiankiPlan = utwory.map((_, k) => [...Array(liczba)].filter((__, i) => i % utwory.length === k).length);
  const etapUtw = utwory.map((u) => Math.min(etUtw.length - 2, o.juz?.utwory?.[u] || 0));
  const krok = utwory.map((_, k) => Math.max(1, Math.ceil((etUtw.length - 1 - etapUtw[k]) / Math.max(1, wzmiankiPlan[k]))));
  const akomp = rodzina.akompaniator && o.utwory?.length && poziom >= 2;
  let iTech = 0, iAk = 0;

  return [...Array(liczba)].map((_, i) => {
    const czesci = [];
    const w = {};
    // gama (perkusja: zamiast gamy temat techniczny)
    if (listaGam.length) {
      const b = wSekwencji(listaGam, i, juz.gama);
      w.gama = b.nazwa;
      czesci.push(wypelnij(naEtap(etGama, b.ulamek).t, slow, { gama: w.gama }));
    } else if (tech.length) czesci.push(tech[iTech++ % tech.length]);
    // etiuda: po wyczerpaniu listy → temat techniczny
    const be = wSekwencji(etiudy, i, juz.etiuda);
    if (be) {
      w.etiuda = be.nazwa;
      czesci.push(wypelnij(naEtap(etEt, be.ulamek).t, slow, { etiuda: w.etiuda }));
    } else if (tech.length) czesci.push(tech[iTech++ % tech.length]);
    // utwór (na zmianę); co 4. lekcja – akompaniator, gdy utwór jest już opanowany w połowie
    const k = i % utwory.length;
    w.utwor = utwory[k];
    const e = Math.min(etUtw.length - 1, etapUtw[k]);
    if (akomp && e >= etUtw.length / 2 && i % 4 === 3) {
      czesci.push(wypelnij(seg.akompaniator[iAk++ % seg.akompaniator.length].t, slow, { utwor: w.utwor }));
    } else {
      czesci.push(wypelnij(etUtw[e].t, slow, { utwor: w.utwor }));
    }
    etapUtw[k] = Math.min(etUtw.length - 1, etapUtw[k] + krok[k]);
    const zdania = czesci.map((c) => zWielkiej(c.replace(/\.$/, '')) + '.');
    // temat: jedna linia; wiersze: każda część (gama, etiuda, utwór) w osobnej linii – czytelniej
    return { temat: zdania.join(' '), wiersze: zdania.join('\n'), czesci, ...w };
  });
}

// Następna gama po podanej (dur → równoległa moll → kolejna dur…), w granicach poziomu.
function nastepnaGama(bib, poziom, ostatnia) {
  const lista = gamy(bib, poziom);
  if (!ostatnia) {
    const maks = bib.gamy.maksZnakow[String(poziom)] ?? 7;
    return lista[Math.max(0, bib.gamy.znaki.indexOf(Math.max(0, maks - 2))) * 2] || lista[0];
  }
  const i = lista.findIndex((g) => g.toLowerCase() === ostatnia.toLowerCase());
  return lista[(i + 1) % lista.length];
}

// ---------- odczyt kontekstu z historii tematów ucznia ----------

const SKROTY = /(?:\b(?:cz|nr|op|z|zesz|fragm|np|tj|ok|c\.d|ww|jw|j\.w)|\b[A-ZŁŚŻŹĆ]|\b(?:Ph|Th|Ch|St))$/;
// Dzieli temat na części (po ". " i "; "), nie tnąc skrótów typu "cz. I", "W. Popp", "nr 3".
function czesciTematu(t) {
  const kawalki = (t || '').split(/(?<=[.;])\s+/);
  const wynik = [];
  for (const k of kawalki) {
    const poprz = wynik.at(-1);
    if (poprz && SKROTY.test(poprz.replace(/[.;]$/, ''))) wynik[wynik.length - 1] = poprz + ' ' + k;
    else wynik.push(k);
  }
  return wynik.map((x) => x.replace(/[.;]\s*$/, '').trim()).filter(Boolean);
}

const RE_GAMA = /\bGam[ay]\s+([A-Ha-h](?:is|es|s)?)[\s-]+(dur|moll?)\b/;
const RE_ETIUDA = /Etiud[ay]\s+(?:[a-ząćęłńóśźż]+\s+)?nr\s*(\d+)/;
const RE_KOMPOZYTOR = /^((?:[A-ZŁŚŻ][a-z]?\.\s?){1,3}\s?[A-ZŁŚŻ][\wąćęłńóśźż'-]+)\.?\s*[-–]\s*(.+)$/;
const NIE_UTWOR = /^(gam|etiud|nr\b|praca z akomp|ćwicz|skale|wprawk|doskonal|spotkanie|omówienie|uroczyst|nieobecn|podczas|przygotowanie do|czytanie|słuchanie|czterodźw|aplikatur|praca nad|utwór dowolny)/i;
const bezCudz = (s) => s.replace(/["„”]/g, '').trim();
const nieUtwor = (s) => NIE_UTWOR.test(bezCudz(s)) || /^[a-ząćęłńóśźż]/.test(bezCudz(s));

// Utwory wymienione w jednej części tematu, np. 'W. Popp -Koncert szwedzki cz. I - rozczytanie'
// → ['W. Popp – Koncert szwedzki cz. I'];  'Koncert, Sonata cz. I - praca…' → ['Koncert', 'Sonata cz. I'].
const CZYNNOSC = /\s+(rozczytanie|praca|ćwiczenie|utrwalenie|utrwalanie|powtórzenie|opanowanie)\b.*$/i;
function utworyZCzesci(c) {
  c = c.replace(/\s*,?\s*utw[óo]r dowolny/gi, '');
  // "Praca z akompaniatorem - Sommer, koncert cz. I - …" → utwory po myślniku
  const ak = c.match(/^praca z akompaniatorem\s*[-–]\s*(.+)$/i);
  if (ak) c = ak[1].charAt(0).toUpperCase() + ak[1].slice(1);
  const k = c.match(RE_KOMPOZYTOR);
  if (k) {
    const tytul = k[2].split(/\s+[-–]\s*|,\s/)[0].replace(CZYNNOSC, '').trim();
    return nieUtwor(tytul) ? [] : [`${k[1]} – ${tytul}`];
  }
  if (nieUtwor(c)) return [];
  const m = c.match(/^(.+?)\s*[-–]\s+/) || c.match(/^(.+?)\s+[-–]\s*/);
  if (!m || m[1].length > 60) return [];
  const czesci = [];
  for (const x of m[1].split(/,\s*/)) {
    if (czesci.length && /^(cz\.?\s*)?[IVX]+$/.test(x)) czesci[czesci.length - 1] += ', ' + x;
    else if (ak && x) { const z = x.charAt(0).toUpperCase() + x.slice(1); if (!nieUtwor(z)) czesci.push(z.trim()); }
    else if (x && !nieUtwor(x)) czesci.push(x.trim());
  }
  return czesci;
}
const tytulUtworu = (u) => bezCudz(u.split(' – ').at(-1)).toLowerCase();
const tenSam = (a, b) => {
  const x = tytulUtworu(a), y = tytulUtworu(b);
  return x === y || x.startsWith(y.split(/\s/)[0]) && y.startsWith(x.split(/\s/)[0]);
};

// Z tematów (od najstarszego do najnowszego) wyciąga bieżące gamy, etiudy i utwory.
// Zwraca podpowiedzi do pól + ile lekcji z bieżącą gamą/etiudą/utworem już było.
function kontekst(bib, tematy, poziom) {
  const lekcje = tematy.filter(Boolean).map((t) => {
    const cz = czesciTematu(t);
    const gama = cz.map((c) => c.match(RE_GAMA)).find(Boolean);
    const et = cz.map((c) => c.match(RE_ETIUDA)).find(Boolean);
    return {
      gama: gama ? `${gama[1]}-${gama[2].replace(/^mol$/, 'moll')}` : null,
      nrEtiudy: et ? Number(et[1]) : null,
      utwory: cz.flatMap(utworyZCzesci),
    };
  });
  const ileOstatnio = (klucz, wart) => {
    let n = 0;
    for (let i = lekcje.length - 1; i >= 0; i--) {
      const v = lekcje[i][klucz];
      if (v == null) continue;
      if (v === wart) n++; else break;
    }
    return n;
  };
  const ostatnia = (k) => [...lekcje].reverse().find((l) => l[k] != null)?.[k] ?? null;

  // utwory z ostatnich 6 lekcji (najnowsze najpierw), scalone z pełniejszą nazwą z historii
  const wszystkie = lekcje.flatMap((l) => l.utwory);
  const utwory = [];
  for (const l of lekcje.slice(-6).reverse()) for (const u of l.utwory) {
    if (utwory.some((x) => tenSam(x, u))) continue;
    const pelny = wszystkie.filter((x) => tenSam(x, u)).sort((a, b) => b.length - a.length)[0];
    utwory.push(pelny || u);
  }
  const wybrane = utwory.slice(0, 3);
  const wzmianki = Object.fromEntries(wybrane.map((u) => [u, wszystkie.filter((x) => tenSam(x, u)).length]));

  const gama = ostatnia('gama'), nrEt = ostatnia('nrEtiudy');
  const juzGama = gama ? ileOstatnio('gama', gama) : 0;
  const juzEt = nrEt ? ileOstatnio('nrEtiudy', nrEt) : 0;
  const { gama: coG, etiuda: coE } = bib.gamy.co;
  return {
    gamy: [...(gama && juzGama < coG ? [gama] : []), nastepnaGama(bib, poziom, gama)],
    etiudy: [...(nrEt && juzEt < coE ? [`Etiuda nr ${nrEt}`] : []), ...(nrEt ? [`Etiuda nr ${nrEt + 1}`] : [])],
    utwory: wybrane,
    juz: { gama: gama && juzGama < coG ? juzGama : 0, etiuda: nrEt && juzEt < coE ? juzEt : 0, utwory: wzmianki },
  };
}

// Lista do wyboru w panelu: tematy wspólne + praca nad utworem + technika, dopasowane do poziomu.
function propozycje(bib, instrument, poziom) {
  return [
    ...bib.wspolne.filter((x) => pasuje(x, poziom)).map((x) => ({ grupa: 'Organizacyjne i występy', temat: x.t, kiedy: x.kiedy })),
    ...(bib.praca_nad_utworem || []).map((t) => ({ grupa: 'Praca nad utworem i estrada', temat: t + '.' })),
    ...technika(bib, instrument, poziom).map((t) => ({ grupa: 'Technika', temat: t + '.' })),
  ];
}

// Pole tekstowe: każda niepusta linia = jedna pozycja (temat / gama / etiuda / utwór).
function linie(tekst) {
  return (tekst || '').split(/\r?\n/).map((s) => s.trim()).filter(Boolean);
}

// Odczyt dziennika Fryderyk z poziomu zalogowanej strony (ta sama domena, sesja nauczyciela).
// TYLKO ODCZYT: wyłącznie GET; adresy zapisujące są zablokowane.

const ZAKAZANE = /(logout|wyloguj|delete|usun|remove|destroy|duplicate|times-copy|copy|send|accept|new-message|\/add|set-single|set-all|\/set\b|\/lessons\/times\/)/i;
const PRZERWA_MS = 300;
const BRAK_TEMATU = 'Temat nie został wprowadzony.';
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

async function pobierz(sciezka) {
  if (ZAKAZANE.test(sciezka)) throw new Error('Zablokowany adres: ' + sciezka);
  const r = await fetch(sciezka, { method: 'GET', credentials: 'same-origin', headers: { 'X-Requested-With': 'XMLHttpRequest' } });
  if (r.url.includes('/users/login')) throw new Error('Sesja wygasła – zaloguj się ponownie.');
  const t = await r.text();
  await sleep(PRZERWA_MS);
  return new DOMParser().parseFromString(t, 'text/html');
}

const tekst = (el) => (el?.textContent || '').replace(/\s+/g, ' ').trim();
const poniedzialek = (d) => { const x = new Date(d); x.setHours(12, 0, 0, 0); x.setDate(x.getDate() - ((x.getDay() + 6) % 7)); return x; };
const iso = (d) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
const dataZTs = (ts) => new Date(ts * 1000);
const poczatekRoku = (d = new Date()) => new Date(d.getMonth() >= 8 ? d.getFullYear() : d.getFullYear() - 1, 8, 1);
const koniecTygodnia = (d = new Date()) => { const x = poniedzialek(d); x.setDate(x.getDate() + 6); x.setHours(23, 59, 59); return x; };

// Uczniowie (pozycje planu) z planu: poprzedni, bieżący i następny tydzień.
async function pozycjePlanu(postep = () => {}) {
  const pozycje = new Map();
  const pn = poniedzialek(new Date());
  for (const przes of [-7, 0, 7]) {
    const d = new Date(pn); d.setDate(d.getDate() + przes);
    postep(`Plan tygodnia ${iso(d)}…`);
    const doc = await pobierz(`/plans/mine/${iso(d)}`);
    for (const b of doc.querySelectorAll('div.block[data-url^="/lessons/details/"]')) {
      const [, poz, lekcja] = b.dataset.url.match(/details\/(\d+)\/(\d+)/);
      // ikon może być kilka (np. „Uzupełnij temat lekcji” przed „Lekcja indywidualna”)
      const indywidualna = !!b.querySelector('.icon.individual, [title*="indywidualn" i]');
      const p = pozycje.get(poz) || { poz, lekcja, indywidualna: false, skrot: tekst(b.querySelector('.text')) };
      p.indywidualna ||= indywidualna;
      pozycje.set(poz, p);
    }
  }
  return [...pozycje.values()];
}

// Szczegóły pozycji: klasa i przedmiot, uczeń.
async function szczegoly(poz, lekcja) {
  const doc = await pobierz(`/lessons/details/${poz}/${lekcja}/mine`);
  const t = tekst(doc.body);
  const klasaPrzedmiot = tekst(doc.querySelector('.name'));
  const [klasa, ...przedmiot] = klasaPrzedmiot.split(',');
  return {
    klasa: klasa.trim(),
    przedmiot: przedmiot.join(',').trim(),
    uczen: (t.match(/Uczeń:\s*(.+?)\s*(?:\(\d+\))?\s*(?:\.\.\.|Dzień:)/) || [])[1] || '',
    sala: (t.match(/Sala:\s*(.+?)\s*(?:Edytuj|$)/) || [])[1] || '',
  };
}

// Lekcje z tematami (cały rok + najbliższe w przód). Temat bywa obcięty („...”).
async function tematy(poz) {
  const doc = await pobierz(`/lessons/subjects/${poz}`);
  const wynik = [];
  for (const tr of doc.querySelectorAll('table.table tbody tr')) {
    const td = tr.querySelector('td[data-ss]');
    const a = tr.querySelector('a[href*="/lessons/subjects-edit/"]');
    if (!td || !a) continue;
    const ts = Number(td.dataset.ss);
    const t = tekst(a);
    wynik.push({
      ts, data: dataZTs(ts),
      godziny: (tekst(td).match(/\d{1,2}:\d{2}\s*-\s*\d{1,2}:\d{2}/) || [''])[0],
      temat: t === BRAK_TEMATU ? '' : t,
      obciety: t.endsWith('...'),
      edycja: a.getAttribute('href'),
    });
  }
  return wynik.sort((a, b) => a.ts - b.ts);
}

// Pełny tekst tematu (formularz edycji – tylko odczyt).
async function pelnyTemat(edycja) {
  const doc = await pobierz(edycja);
  const pole = doc.querySelector('textarea[name^="subject["]');
  return { temat: (pole?.value || pole?.textContent || '').trim(), nauczyciel: pole?.name.match(/\d+/)?.[0] || null };
}

// Frekwencja: wszystkie komórki od początku roku (stronicowanie „Poprzednie dni”).
async function frekwencja(poz, postep = () => {}) {
  const komorki = new Map();
  const odRoku = poczatekRoku().getTime() / 1000;
  let doc = await pobierz(`/lessons/attendance/${poz}`);
  for (let strona = 0; strona < 12; strona++) {
    let nowe = 0, najwczesniej = Infinity;
    for (const c of doc.querySelectorAll('div[data-date][data-student_id][data-attendance_id]')) {
      const ts = Number(c.dataset.date);
      najwczesniej = Math.min(najwczesniej, ts);
      const klucz = `${ts}:${c.dataset.student_id}`;
      if (komorki.has(klucz)) continue;
      nowe++;
      komorki.set(klucz, {
        ts, uczen: c.dataset.student_id, id: c.dataset.attendance_id,
        stan: c.querySelector('[data-absence]')?.dataset.absence || '',
        opis: (c.getAttribute('title') || '').split(',')[0],
        zapisUrl: c.dataset.presentUrl || '',
      });
    }
    const wstecz = doc.querySelector('[data-trigger="prev"][data-url]')?.dataset.url;
    if (!nowe || !wstecz || najwczesniej <= odRoku) break;
    postep(`Frekwencja – wcześniejsze tygodnie (${strona + 1})…`);
    doc = await pobierz(wstecz);
  }
  return [...komorki.values()].sort((a, b) => a.ts - b.ts);
}

// Lekcje do przodu: Fryderyk tworzy wpisy tematów dopiero, gdy ktoś otworzy plan danego tygodnia
// (tak jak nauczyciel przewijający kalendarz). Otwieramy plan kolejnych tygodni, potem czytamy
// tematy i frekwencję tych tygodni. Tylko GET.
async function tygodnieDoPrzodu(poz, tygodnie, postep = () => {}) {
  const pn = poniedzialek(new Date());
  const komorki = [];
  for (let k = 1; k <= tygodnie; k++) {
    const d = new Date(pn); d.setDate(d.getDate() + 7 * k);
    postep(`Otwieram plan tygodnia ${iso(d)}…`);
    await pobierz(`/plans/mine/${iso(d)}`);
    const doc = await pobierz(`/lessons/attendance/${poz}/${Math.floor(d.getTime() / 1000)}`);
    komorki.push(...komorkiFrekwencji(doc));
  }
  return { lekcje: await tematy(poz), komorki };
}

function komorkiFrekwencji(doc) {
  return [...doc.querySelectorAll('div[data-date][data-student_id][data-attendance_id]')].map((c) => ({
    ts: Number(c.dataset.date), uczen: c.dataset.student_id, id: c.dataset.attendance_id,
    stan: c.querySelector('[data-absence]')?.dataset.absence || '',
    opis: (c.getAttribute('title') || '').split(',')[0],
    zapisUrl: c.dataset.presentUrl || '',
  }));
}

// Opis przedmiotu („Realizowane treści”).
async function opisPrzedmiotu(poz) {
  const doc = await pobierz(`/lessons/description/${poz}`);
  const t = (doc.querySelector('.content') || doc.body).innerText || tekst(doc.body);
  return t;
}

// ---------- ZAPIS – wywoływany WYŁĄCZNIE po kliknięciu nauczyciela w panelu ----------
// Dozwolone są tylko dwa rodzaje zapisu: temat lekcji i NOWY wpis frekwencji (pusta kratka).

const ADRES_TEMATU = /^\/lessons\/subjects-edit\/\d+\/\d+$/;
const ADRES_FREKWENCJI = /^\/lessons-attendances\/set-single\/0\/\d+\/\d+\/\d+\/\d+\/[1-9]$/;
const norm = (t) => (t || '').replace(/\r\n/g, '\n').replace(/\s+/g, ' ').trim();

// Temat: pobiera formularz edycji, zmienia TYLKO pole tematu (reszta – np. komentarze – bez zmian),
// wysyła jak przycisk „Zapisz zmiany” i sprawdza, czy temat jest w dzienniku.
async function zapiszTemat(edycja, temat) {
  if (!ADRES_TEMATU.test(edycja)) throw new Error('Niedozwolony adres zapisu: ' + edycja);
  const doc = await pobierz(edycja);
  const pole = doc.querySelector('textarea[name^="subject["]');
  const form = pole?.closest('form');
  if (!form) throw new Error('Nie znalazłem formularza tematu.');
  const dane = new URLSearchParams();
  for (const el of form.querySelectorAll('input, textarea, select')) {
    if (!el.name || el.disabled || ['submit', 'button', 'file'].includes(el.type)) continue;
    if (['checkbox', 'radio'].includes(el.type) && !el.checked) continue;
    if (el.tagName === 'SELECT' && el.multiple) { for (const o of el.selectedOptions) dane.append(el.name, o.value); continue; }
    dane.append(el.name, el === pole ? temat : el.tagName === 'TEXTAREA' ? el.textContent : el.value);
  }
  if (!dane.has('_method')) dane.set('_method', 'PUT');
  const r = await fetch(edycja, { method: 'POST', credentials: 'same-origin', body: dane,
    headers: { 'Content-Type': 'application/x-www-form-urlencoded; charset=UTF-8' } });
  if (!r.ok) throw new Error(`Fryderyk odrzucił zapis tematu (kod ${r.status}).`);
  await sleep(PRZERWA_MS);
  const spr = await pobierz(edycja);
  const jest = spr.querySelector('textarea[name^="subject["]')?.textContent;
  if (norm(jest) !== norm(temat)) throw new Error('Temat nie zapisał się poprawnie – sprawdź lekcję w dzienniku.');
}

// Frekwencja: tylko pusta kratka (id 0). typ: 1 obecny, 2 nieobecny, 3 nieobecność usprawiedliwiona.
async function zapiszFrekwencje(zapisUrl, typ) {
  const url = (zapisUrl || '').replace(/\/\d+$/, '/' + typ);
  if (!ADRES_FREKWENCJI.test(url)) throw new Error('Niedozwolony adres frekwencji: ' + url);
  const r = await fetch(url, { method: 'GET', credentials: 'same-origin', headers: { 'X-Requested-With': 'XMLHttpRequest' } });
  const j = await r.json().catch(() => null);
  if (!r.ok || String(j?.type) !== String(typ)) throw new Error('Frekwencja nie zapisała się poprawnie.');
  await sleep(PRZERWA_MS);
  return j.id;
}

// Panel „Fryderyk – pomocnik”: odczyt braków, propozycje tematów, zapis wyłącznie po kliknięciu nauczyciela.


const ID = 'fryderyk-pomocnik';
const PRZERWA_LEKCJE_MS = 2000;
const DNI = ['nd', 'pn', 'wt', 'śr', 'cz', 'pt', 'sb'];
const STANY = { present: 'obecny', 'explained-absence': 'nieob. uspr.', late: 'spóźnienie', absence: 'nieobecny', '': '—' };
const esc = (s) => String(s ?? '').replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const dzien = (d) => `${DNI[d.getDay()]} ${String(d.getDate()).padStart(2, '0')}.${String(d.getMonth() + 1).padStart(2, '0')}`;
const NIEOBECNOSC = /^Nieobecno/i;
const wierszPozycji = (x) => `<div class="poz"><input class="nazwa" value="${esc(x.nazwa)}" placeholder="nazwa">
  <input class="ile" type="number" min="1" max="20" value="${x.lekcji}" title="ile lekcji"><button class="maly usun" data-usun title="usuń">×</button></div>`;
const odm = (n, [jeden, kilka, wiele]) => `${n} ${n === 1 ? jeden : n % 10 >= 2 && n % 10 <= 4 && (n % 100 < 12 || n % 100 > 14) ? kilka : wiele}`;

const CSS = `
:host { all: initial; }
* { box-sizing: border-box; }
.tlo { position: fixed; inset: 0; background: rgba(20,24,31,.45); z-index: 2147483646; }
.okno { position: fixed; inset: 20px; z-index: 2147483647; background: #fff; border-radius: 12px;
  box-shadow: 0 20px 60px rgba(0,0,0,.35); display: flex; flex-direction: column; overflow: hidden;
  font: 14px/1.45 system-ui, -apple-system, "Segoe UI", Roboto, sans-serif; color: #1d2430; }
header { display: flex; align-items: center; gap: 14px; padding: 10px 18px; min-height: 60px; border-bottom: 1px solid #e3e7ee; background: #f6f8fb; }
header h1 { font-size: 16px; margin: 0; font-weight: 650; white-space: nowrap; }
header h1 .nuta { color: #2457c5; }
header .info { flex: 1; min-width: 0; display: flex; align-items: center; gap: 6px 14px; flex-wrap: wrap; color: #5b6677; font-size: 13px; }
header .kto { display: flex; flex-direction: column; line-height: 1.25; }
header .kto b { font-size: 15.5px; color: #1d2430; }
header .zakres { display: flex; align-items: center; gap: 8px; padding-left: 14px; border-left: 1px solid #dde2ea; }
header .tygodnie { width: auto; padding: 3px 6px; font-size: 13px; }
.tryb { font-size: 12px; background: #fff4d6; color: #7a5600; border: 1px solid #f0d58a; border-radius: 999px; padding: 2px 10px; white-space: nowrap; }
button { font: inherit; border: 1px solid #c9d1dd; background: #fff; border-radius: 6px; padding: 6px 12px; cursor: pointer; color: inherit; transition: background .12s, border-color .12s; }
button:hover { background: #f0f3f8; }
button:focus-visible, .chip:focus-visible { outline: 2px solid #2457c5; outline-offset: 1px; }
button.glowny { background: #2457c5; border-color: #2457c5; color: #fff; font-weight: 600; }
button.glowny:hover { background: #1d48a6; }
button:disabled { opacity: .5; cursor: not-allowed; }
.tresc { flex: 1; overflow: auto; padding: 16px 18px; }
table { border-collapse: collapse; width: 100%; }
th, td { text-align: left; padding: 8px; border-bottom: 1px solid #edf0f4; vertical-align: top; }
th { font-size: 12px; color: #5b6677; font-weight: 600; position: sticky; top: -16px; background: #fff; z-index: 1; }
tr.klik { cursor: pointer; } tr.klik:hover td { background: #f3f6fc; }
tr.klik td:last-child::after { content: '›'; float: right; color: #9aa4b2; font-size: 18px; line-height: 1; }
tr.gotowe td { color: #7b8594; }
.liczba { font-variant-numeric: tabular-nums; text-align: center; }
.zero { color: #1f8a4c; }
.braki { color: #b3261e; font-weight: 650; }
.szary { color: #7b8594; font-size: 12px; }
.uklad { display: grid; grid-template-columns: minmax(0, 1fr) 340px; gap: 18px; align-items: start; }
.prawa { position: sticky; top: 0; }
.prawa .dodatki { max-height: calc(100vh - 210px); overflow-y: auto; border: 1px solid #e3e7ee; border-radius: 8px; padding: 6px 8px; background: #fbfcfe; margin: 0; }
.etykieta { display: block; font-size: 12px; color: #5b6677; margin-bottom: 6px; font-weight: 600; text-transform: uppercase; letter-spacing: .03em; }
.etykieta .szary { text-transform: none; letter-spacing: 0; font-weight: 400; }
.pola { display: grid; grid-template-columns: 1fr 1fr 1.3fr; gap: 16px; margin-bottom: 16px; align-items: start;
  padding: 12px 14px; border: 1px solid #e3e7ee; border-radius: 10px; background: #fbfcfe; }
.poz { display: flex; gap: 6px; margin-bottom: 6px; align-items: center; }
.poz .nazwa { flex: 1; min-width: 0; } .poz .ile { width: 54px; flex: none; text-align: center; }
.poz .usun { margin: 0; color: #8f1d16; border-color: transparent; background: transparent; font-size: 15px; padding: 2px 7px; }
.poz .usun:hover { background: #fde8e7; }
.pozycje:empty::before { content: 'brak'; display: block; color: #9aa4b2; font-size: 12.5px; padding: 4px 0 8px; }
.grupa-tyt { margin: 8px 0 4px; font-weight: 600; text-transform: uppercase; font-size: 11px; letter-spacing: .04em; }
.chip.blok { display: block; width: 100%; border-radius: 6px; margin-bottom: 4px; }
.chip.poprz { white-space: normal; line-height: 1.35; display: -webkit-box; -webkit-line-clamp: 3; -webkit-box-orient: vertical; overflow: hidden; }
.chip.poprz.wl .szary { color: #d7f0e0; }
textarea, input, select { font: inherit; border: 1px solid #c9d1dd; border-radius: 6px; padding: 6px 8px; width: 100%; color: inherit; background: #fff; }
textarea:focus, input:focus, select:focus { outline: none; border-color: #2457c5; box-shadow: 0 0 0 3px rgba(36,87,197,.15); }
textarea { resize: vertical; min-height: 76px; }
td textarea.temat { min-height: 0; font-size: 13px; line-height: 1.5; resize: none; overflow: hidden; }
.znacznik { display: inline-block; margin-top: 3px; font-size: 11px; padding: 1px 7px; border-radius: 999px; background: #eef2f8; color: #3b4a60; white-space: nowrap; }
.znacznik.przod { background: #e6f4ea; color: #1e6b34; }
.znacznik.brak { background: #fde8e7; color: #8f1d16; }
.dodatki .grupa { margin-top: 8px; display: flex; flex-wrap: wrap; gap: 6px; align-items: center; }
.chip { border-radius: 999px; padding: 4px 11px; font-size: 12.5px; background: #fff; border: 1px solid #c9d1dd; text-align: left; }
.chip:hover { border-color: #1f8a4c; }
.chip.wl { background: #1f8a4c; border-color: #1f8a4c; color: #fff; }
.chip.wl::before { content: '✓ '; font-weight: 700; }
.chip.wl:hover { background: #1a7541; }
td.dod { width: 22%; } td.dod .chip { margin: 0 4px 4px 0; display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical; overflow: hidden; white-space: normal; text-align: left; border-radius: 6px; }
td.dod .chip:not(.wl) { color: #7b8594; text-decoration: line-through; }
button.maly { font-size: 12px; padding: 3px 9px; }
td.frek { white-space: nowrap; }
.fr { min-width: 34px; padding: 4px 8px; margin-right: 4px; font-weight: 600; font-size: 12.5px; border-radius: 6px; }
button.fr { color: #5b6677; }
button.fr.ob.wl { background: #1f8a4c; border-color: #1f8a4c; color: #fff; }
button.fr.nb.wl { background: #c62828; border-color: #c62828; color: #fff; }
button.fr.u.wl { background: #e8a33d; border-color: #e8a33d; color: #fff; }
span.fr.jest { display: inline-block; border: 1px solid; }
span.fr.jest.ob { color: #1f8a4c; border-color: #9fd3b3; background: #eef8f1; }
span.fr.jest.nb { color: #a5481a; border-color: #f0c39c; background: #fdf3ea; }
textarea.temat.recznie { border-color: #e8a33d; background: #fffdf7; }
.ok { color: #1f8a4c; font-weight: 650; white-space: nowrap; }
tr.zapisany td { background: #f3faf5; }
tr.trwa td { background: #f3f6fc; }
td.tekst { white-space: pre-line; font-size: 13px; }
button.zapisz { border-color: #1f8a4c; color: #1f8a4c; font-weight: 600; white-space: nowrap; }
button.zapisz:hover { background: #e9f6ee; }
.zapisuje .tresc button, .zapisuje .stopka button, .zapisuje [data-a="wstecz"], .zapisuje .tygodnie { pointer-events: none; opacity: .45; }
.zapisuje tr.trwa button.zapisz { opacity: 1; }
.potwierdzenie { position: absolute; inset: 0; background: rgba(20,24,31,.45); display: grid; place-items: center; z-index: 5; }
.potwierdzenie .karta { background: #fff; border-radius: 12px; width: min(1100px, 92%); max-height: 88%; display: flex; flex-direction: column; box-shadow: 0 20px 60px rgba(0,0,0,.3); }
.potwierdzenie h2 { font-size: 16px; margin: 0; padding: 14px 18px; border-bottom: 1px solid #e3e7ee; }
.potwierdzenie .przewin { overflow: auto; padding: 4px 18px; }
.potwierdzenie th { top: 0; }
.potwierdzenie .przyciski { display: flex; justify-content: flex-end; gap: 10px; padding: 12px 18px; border-top: 1px solid #e3e7ee; background: #f6f8fb; border-radius: 0 0 12px 12px; }
[hidden] { display: none !important; }
.stopka { border-top: 1px solid #e3e7ee; padding: 10px 18px; display: flex; gap: 10px; align-items: center; background: #f6f8fb; }
.stopka .info { flex: 1; color: #5b6677; font-size: 13px; }
.ladowanie { padding: 60px 20px; text-align: center; color: #5b6677; }
.krec { width: 28px; height: 28px; margin: 0 auto 14px; border: 3px solid #dde4f0; border-top-color: #2457c5; border-radius: 50%; animation: obrot .8s linear infinite; }
@keyframes obrot { to { transform: rotate(360deg); } }
.pasek { width: 280px; height: 6px; margin: 14px auto 0; background: #e3e7ee; border-radius: 999px; overflow: hidden; }
.pasek i { display: block; height: 100%; background: #2457c5; border-radius: 999px; transition: width .3s; }
.pusto { padding: 28px; text-align: center; color: #1f8a4c; font-weight: 600; background: #f3faf5; border-radius: 10px; }
.blad { background: #fde8e7; color: #8f1d16; padding: 10px 12px; border-radius: 8px; margin-bottom: 12px; }
.uwaga { background: #fff8e6; color: #7a5600; border: 1px solid #f0d58a; padding: 8px 12px; border-radius: 8px; margin-bottom: 12px; font-size: 13px; }
`;

function start(bib) {
  const istn = document.getElementById(ID);
  // kolejne kliknięcie zakładki: pokaż/ukryj – wczytane dane i niezapisane zmiany zostają
  if (istn) { istn.style.display = istn.style.display === 'none' ? '' : 'none'; return; }
  const host = document.createElement('div');
  host.id = ID;
  document.body.appendChild(host);
  const root = host.attachShadow({ mode: 'open' });
  root.innerHTML = `<style>${CSS}</style><div class="tlo"></div><div class="okno">
    <header><h1><span class="nuta">♪</span> Fryderyk – pomocnik</h1><div class="info"></div><span class="tryb">zapisuje tylko po Twoim kliknięciu</span>
    <button data-a="zamknij" title="Ukryj panel (Esc). Kliknij zakładkę, by wrócić – dane zostają.">Zamknij</button></header>
    <div class="tresc"></div><div class="stopka" hidden></div></div>`;
  const $ = (s) => root.querySelector(s);
  const tresc = $('.tresc'), stopka = $('.stopka'), info = $('header .info'), okno = $('.okno');
  const ukryj = () => { host.style.display = 'none'; };
  root.addEventListener('click', (e) => {
    const a = e.target.closest('[data-a]')?.dataset.a;
    if (a === 'zamknij' || e.target.classList.contains('tlo')) ukryj();
    if (a === 'wstecz') {
      if (stan.niezapisane?.() && !confirm('Masz ręcznie zmienione tematy, które nie są zapisane. Wrócić do listy uczniów?')) return;
      widokUczniow();
    }
    if (a === 'odswiez') wczytajUczniow().catch(blad);
  });
  document.addEventListener('keydown', (e) => {
    if (e.key !== 'Escape' || host.style.display === 'none') return;
    const modal = root.querySelector('.potwierdzenie');
    modal ? modal.remove() : ukryj();
  });

  const stan = { uczniowie: [], ulamek: null };
  const postep = (t, u) => {
    if (u !== undefined) stan.ulamek = u;
    tresc.innerHTML = `<div class="ladowanie"><div class="krec"></div>${esc(t)}
      ${stan.ulamek != null ? `<div class="pasek"><i style="width:${Math.round(stan.ulamek * 100)}%"></i></div>
      <div class="szary" style="margin-top:10px">Sprawdzam cały rok szkolny – pierwsze wczytanie trwa ok. minuty.</div>` : ''}</div>`;
  };
  const blad = (e) => { tresc.innerHTML = `<div class="blad">${esc(e.message || e)}</div>`; console.error(e); };

  async function wczytajUczniow() {
    stan.niezapisane = null;
    stopka.hidden = true;
    info.textContent = '';
    postep('Wczytuję plan zajęć…', 0);
    const poz = (await pozycjePlanu(postep)).filter((p) => p.indywidualna);
    for (const [i, p] of poz.entries()) {
      postep(`Wczytuję uczniów (${i + 1}/${poz.length})…`, (i + 0.5) / (poz.length || 1));
      let sz = await szczegoly(p.poz, p.lekcja);
      if (!sz.uczen) { await new Promise((r) => setTimeout(r, 1500)); sz = await szczegoly(p.poz, p.lekcja); } // ponowna próba
      if (!sz.uczen) sz.uczen = p.skrot.split(' - ')[0]; // ostatecznie: nazwisko z kafelka planu
      Object.assign(p, sz);
      p.lekcje = await tematy(p.poz);
      postep(`Wczytuję uczniów (${i + 1}/${poz.length}) – frekwencja od początku roku…`);
      p.frekwencja = await frekwencja(p.poz);
      p.instrument = wykryjInstrument(bib, p.przedmiot);
      p.wykryta = wykryjKlase(bib, p.klasa) || {};
      const teraz = Date.now() / 1000;
      liczBraki(p);
      p.ostatni = [...p.lekcje].reverse().find((l) => l.ts < teraz && l.temat && !NIEOBECNOSC.test(l.temat));
    }
    stan.uczniowie = poz.sort((a, b) => a.uczen.localeCompare(b.uczen, 'pl'));
    stan.ulamek = null;
    widokUczniow();
  }

  // zaległości od początku roku szkolnego do teraz
  function liczBraki(p) {
    const teraz = Date.now() / 1000, od = poczatekRoku().getTime() / 1000;
    const fr = new Map((p.frekwencja || []).map((c) => [c.ts, c]));
    const przeszle = p.lekcje.filter((l) => l.ts >= od && l.ts < teraz);
    p.brakiTematu = przeszle.filter((l) => !l.temat).length;
    p.brakiFr = przeszle.filter((l) => fr.has(l.ts) && !fr.get(l.ts).stan).length;
  }

  function widokUczniow() {
    tresc.onclick = tresc.oninput = null;
    stan.niezapisane = null;
    $('h1').hidden = false;
    info.textContent = `${odm(stan.uczniowie.length, ['uczeń', 'uczniów', 'uczniów'])} · zaległości od ${dzien(poczatekRoku())} do dziś`;
    const sT = stan.uczniowie.reduce((a, p) => a + p.brakiTematu, 0), sF = stan.uczniowie.reduce((a, p) => a + p.brakiFr, 0);
    stopka.hidden = false;
    stopka.innerHTML = `<span class="info">${sT || sF ? `Razem brakuje: <b>${odm(sT, ['temat', 'tematy', 'tematów'])}</b>, <b>${odm(sF, ['frekwencja', 'frekwencje', 'frekwencji'])}</b>. Kliknij ucznia, aby uzupełnić.`
      : 'Wszystko uzupełnione ✓'}</span><button data-a="odswiez">Odśwież dane</button>`;
    tresc.innerHTML = `<table><thead><tr><th>Uczeń</th><th>Klasa</th><th>Instrument</th>
      <th class="liczba">Bez tematu</th><th class="liczba">Bez frekwencji</th><th>Ostatni temat</th></tr></thead><tbody>
      ${stan.uczniowie.map((p, i) => `<tr class="klik ${p.brakiTematu || p.brakiFr ? '' : 'gotowe'}" data-i="${i}">
        <td><b>${esc(p.uczen)}</b></td><td>${esc(p.klasa)}</td>
        <td>${esc(p.instrument || '?')} <span class="szary">${esc(p.przedmiot)}</span></td>
        <td class="liczba ${p.brakiTematu ? 'braki' : 'zero'}">${p.brakiTematu || '✓'}</td>
        <td class="liczba ${p.brakiFr ? 'braki' : 'zero'}">${p.brakiFr || '✓'}</td>
        <td class="szary">${p.ostatni ? esc(dzien(p.ostatni.data)) + ' – ' + esc(p.ostatni.temat.length > 95 ? p.ostatni.temat.slice(0, 92).replace(/\s+\S*$/, '') + '…' : p.ostatni.temat) : ''}</td></tr>`).join('')}
      </tbody></table>`;
    tresc.querySelectorAll('tr.klik').forEach((tr) => tr.addEventListener('click', () => widokUcznia(stan.uczniowie[tr.dataset.i])));
  }

  async function widokUcznia(p, tygodnie = p.tygodnie || 0) {
    try {
      if (!p.pelne) {
        p.pelne = true;
        // pełne teksty ostatnich tematów (do odczytu gam, etiud i utworów)
        const zTematem = p.lekcje.filter((l) => l.temat && !NIEOBECNOSC.test(l.temat) && l.ts < Date.now() / 1000).slice(-12);
        for (const l of zTematem) if (l.obciety) {
          postep(`${p.uczen}: czytam pełne tematy…`);
          l.temat = (await pelnyTemat(l.edycja)).temat || l.temat;
          l.obciety = false;
        }
      }
      if (tygodnie > (p.tygodnie || 0)) {
        const { lekcje, komorki } = await tygodnieDoPrzodu(p.poz, tygodnie, postep);
        const stare = new Map(p.lekcje.map((l) => [l.ts, l]));
        p.lekcje = lekcje.map((l) => (stare.get(l.ts)?.temat && !stare.get(l.ts).obciety ? { ...l, temat: stare.get(l.ts).temat, obciety: false } : l));
        const znane = new Set(p.frekwencja.map((c) => c.ts + ':' + c.uczen));
        for (const c of komorki) if (!znane.has(c.ts + ':' + c.uczen)) { p.frekwencja.push(c); znane.add(c.ts + ':' + c.uczen); }
      }
      p.tygodnie = Math.max(p.tygodnie || 0, tygodnie);
    } catch (e) { return blad(e); }
    const fr = new Map(p.frekwencja.map((c) => [c.ts, c]));
    const teraz = Date.now() / 1000;
    const pierwszaLuka = p.lekcje.find((l) => l.ts < teraz && (!l.temat || !fr.get(l.ts)?.stan) && l.ts >= poczatekRoku().getTime() / 1000);
    const historia = p.lekcje.filter((l) => l.temat && !NIEOBECNOSC.test(l.temat) && l.ts < (pierwszaLuka?.ts ?? teraz)).map((l) => l.temat);
    const poziom0 = p.wykryta.poziom || 6;
    const ctx = kontekst(bib, historia, poziom0);
    const od = pierwszaLuka ? pierwszaLuka.data : new Date();
    const doo = koniecTygodnia(); doo.setDate(doo.getDate() + 7 * tygodnie);
    // pole „Gamy” od razu pokazuje wszystkie gamy, które zostaną użyte w domyślnym zakresie
    const nBrak = p.lekcje.filter((l) => l.ts >= od.getTime() / 1000 - 3600 && l.ts <= doo.getTime() / 1000 && !l.temat).length;
    const { gama: coG, etiuda: coE } = bib.gamy.co;
    // bieżąca gama/etiuda: tylko pozostałe lekcje (część była już wcześniej), kolejne – domyślna liczba
    const startGamy = ctx.gamy.map((nazwa, i) => ({ nazwa, lekcji: i === 0 && ctx.juz.gama ? coG - ctx.juz.gama : coG }));
    const maGamy = bib.rodziny[bib.instrumenty[p.instrument]?.rodzina]?.gamy !== false;
    while (maGamy && startGamy.reduce((a, x) => a + x.lekcji, 0) < nBrak) startGamy.push({ nazwa: nastepnaGama(bib, poziom0, startGamy.at(-1)?.nazwa), lekcji: coG });
    const startEtiud = ctx.etiudy.map((nazwa, i) => ({ nazwa, lekcji: i === 0 && ctx.juz.etiuda ? coE - ctx.juz.etiuda : coE }));


    // dodatkowe zagadnienia (uniwersalne) – do zaznaczenia u góry
    const dodatki = [
      ...(bib.praca_nad_utworem || []).map((t) => ({ grupa: 'Praca nad utworem', t })),
      ...bib.wspolne.filter((x) => poziom0 >= x.od && poziom0 <= x.do).map((x) => ({ grupa: 'Organizacyjne i występy', t: x.t.replace(/\.$/, '') })),
    ];
    // poprzednie tematy ucznia (najnowsze pierwsze, bez powtórzeń i nieobecności)
    const poprzednie = [];
    for (const l of [...p.lekcje].reverse()) {
      if (!l.temat || l.obciety || NIEOBECNOSC.test(l.temat) || l.ts > Date.now() / 1000) continue;
      if (!poprzednie.some((x) => x.temat === l.temat)) poprzednie.push({ temat: l.temat, data: l.data });
      if (poprzednie.length >= 12) break;
    }
    dodatki.unshift(...poprzednie.map((x) => ({ grupa: 'Poprzednie tematy ucznia', t: x.temat.replace(/\.$/, ''), data: x.data })));
    const grupy = [...new Set(dodatki.map((d) => d.grupa))];
    const sprawdzone = pierwszaLuka ? `Pierwsza zaległość: ${esc(dzien(od))}` : `Od ${esc(dzien(poczatekRoku()))} brak zaległości`;
    $('h1').hidden = true;
    info.innerHTML = `<button data-a="wstecz">← Uczniowie</button>
      <div class="kto"><b>${esc(p.uczen)}</b><span class="szary">${esc(p.klasa)} · ${esc(p.przedmiot)}</span></div>
      <div class="zakres"><span>${sprawdzone}</span><span>· lekcje do <b>${esc(dzien(doo))}</b></span>
      <select class="tygodnie" title="Lekcje do przodu">${[0, 1, 2, 3, 4, 6, 8].map((t) => `<option value="${t}" ${t === tygodnie ? 'selected' : ''}>${t ? `+${t} tyg. do przodu` : 'do końca tygodnia'}</option>`).join('')}</select></div>`;
    info.querySelector('select.tygodnie').onchange = (e) => widokUcznia(p, Number(e.target.value));
    // dziennik nie ma jeszcze lekcji w wybranych tygodniach do przodu
    const ostatniaWDzienniku = p.lekcje.at(-1);
    const uwagaPrzod = tygodnie && ostatniaWDzienniku && ostatniaWDzienniku.ts < koniecTygodnia().getTime() / 1000 + 86400
      ? `<div class="uwaga">Fryderyk ma na razie lekcje tylko do <b>${esc(dzien(ostatniaWDzienniku.data))}</b> – dalszych tygodni jeszcze nie mogę uzupełnić.</div>` : '';
    tresc.innerHTML = `<div class="uklad"><div class="lewa">
      <div class="pola">
        <div><span class="etykieta">Gamy <span class="szary">· ile lekcji</span></span><div class="pozycje" data-lista="gamy">${startGamy.map((x) => wierszPozycji(x)).join('')}</div>
          <button class="maly" data-dodaj="gamy">+ gama</button></div>
        <div><span class="etykieta">Etiudy <span class="szary">· ile lekcji</span></span><div class="pozycje" data-lista="etiudy">${startEtiud.map((x) => wierszPozycji(x)).join('')}</div>
          <button class="maly" data-dodaj="etiudy">+ etiuda</button></div>
        <div><span class="etykieta">Utwory <span class="szary">· na zmianę, jeden w linii</span></span><textarea name="utwory" rows="5">${esc(ctx.utwory.join('\n'))}</textarea></div>
      </div>
      ${uwagaPrzod}<div class="lista"></div>
      </div><div class="prawa">
        <span class="etykieta">Propozycje <span class="szary">· kliknij, by dodać do wszystkich lekcji</span></span><div class="dodatki">
          ${grupy.map((g) => `<div class="szary grupa-tyt">${esc(g)}</div>
            ${dodatki.map((d, i) => d.grupa === g ? `<button class="chip blok ${d.data ? 'poprz' : ''}" data-dodatek="${i}">${d.data ? `<span class="szary">${esc(dzien(d.data))}</span> ` : ''}${esc(d.t)}</button>` : '').join('')}`).join('')}
        </div>
      </div></div>`;
    const pole = (n) => tresc.querySelector(`[name="${n}"]`);
    const czytajPozycje = (lista) => [...tresc.querySelectorAll(`[data-lista="${lista}"] .poz`)]
      .map((r) => ({ nazwa: r.querySelector('.nazwa').value.trim(), lekcji: Math.max(1, Number(r.querySelector('.ile').value) || 1) }))
      .filter((x) => x.nazwa);

    // stan wyborów nauczyciela
    const wybraneDodatki = [];          // kolejność kliknięcia
    const dodatkiLekcji = new Map();    // ts → Set(indeksy) – ręczne zmiany w wierszu
    const obecnosc = new Map();         // ts → 'ob' | 'nb' | 'u'
    const reczne = new Map();           // ts → tekst wpisany ręcznie w polu tematu
    const NIEOB_TEMAT = { nb: 'Nieobecność.', u: 'Nieobecność usprawiedliwiona.' };
    const TYP_FR = { ob: 1, nb: 2, u: 3 };
    const zapisane = new Map();         // ts → { temat, ob } – zapisane w tej sesji
    let ostatnie = [], trwaZapis = false, bladZapisu = '';
    stan.niezapisane = () => reczne.size;
    // stan z chwili otwarcia – zapis nie przesuwa propozycji w pozostałych wierszach
    const wpisy = p.lekcje.filter((l) => l.ts >= od.getTime() / 1000 - 3600 && l.ts <= doo.getTime() / 1000 && (!l.temat || !fr.get(l.ts)?.stan)).map((l) => ({ ...l }));
    const frStart = new Map(wpisy.map((l) => [l.ts, fr.get(l.ts) ? { ...fr.get(l.ts) } : null]));

    const przelicz = () => {
      const doUzup = wpisy;
      const nieobecna = (l) => ['nb', 'u'].includes(obecnosc.get(l.ts)) || /absence/.test(frStart.get(l.ts)?.stan || '');
      const naTemat = doUzup.filter((l) => !l.temat && !nieobecna(l));
      const gamy = czytajPozycje('gamy'), etiudy = czytajPozycje('etiudy');
      // etap pracy kontynuowany z historii tylko, gdy pierwsza pozycja to nadal ta bieżąca
      const juzG = gamy[0]?.nazwa === ctx.gamy[0] ? ctx.juz.gama : 0;
      const juzE = etiudy[0]?.nazwa === ctx.etiudy[0] ? ctx.juz.etiuda : 0;
      const plan = planLekcji(bib, {
        instrument: p.instrument, poziom: poziom0, liczba: naTemat.length,
        gamy, etiudy, utwory: linie(pole('utwory').value),
        juz: { gama: juzG, etiuda: juzE, utwory: ctx.juz.utwory },
      });
      const wiersze = doUzup.map((l) => {
        const c = frStart.get(l.ts);
        const w = { l, c, przod: l.ts > teraz, brakFr: !c?.stan, ob: obecnosc.get(l.ts) || 'ob', zapis: zapisane.get(l.ts) };
        if (!l.temat) {
          const k = naTemat.indexOf(l);
          // dodatki: ręczny wybór w wierszu albo kolejny z zaznaczonych (po jednym na lekcję)
          w.dodatki = dodatkiLekcji.get(l.ts) || new Set(wybraneDodatki);
          const nieob = NIEOB_TEMAT[w.brakFr ? w.ob : ''] || (/explained/.test(c?.stan || '') ? NIEOB_TEMAT.u : /absence/.test(c?.stan || '') ? NIEOB_TEMAT.nb : '');
          const auto = nieob || [plan[k]?.wiersze ?? '', ...[...w.dodatki].map((i) => dodatki[i].t + '.')].filter(Boolean).join('\n');
          w.prop = reczne.get(l.ts) ?? auto;
          w.recznie = reczne.has(l.ts);
        }
        return w;
      });
      ostatnie = wiersze;
      requestAnimationFrame(() => tresc.querySelectorAll('textarea.temat').forEach((t) => { t.style.height = 'auto'; t.style.height = t.scrollHeight + 2 + 'px'; }));
      const przyciskFr = (w) => !w.brakFr
        ? `<span class="fr jest ${w.c.stan === 'present' ? 'ob' : 'nb'}">${esc(STANY[w.c.stan] ?? w.c.opis)}</span><br><span class="szary">w dzienniku</span>`
        : ['ob', 'nb', 'u'].map((x) => `<button class="fr ${x} ${w.ob === x ? 'wl' : ''}" data-fr="${x}" data-ts="${w.l.ts}" title="${{ ob: 'obecny', nb: 'nieobecny', u: 'nieobecność usprawiedliwiona' }[x]}">${{ ob: 'ob', nb: 'nb', u: 'u' }[x]}</button>`).join('');
      const kolDod = wybraneDodatki.length > 0;
      tresc.querySelector('.lista').innerHTML = (bladZapisu ? `<div class="blad"><b>Zapis przerwany.</b> ${esc(bladZapisu)}</div>` : '')
        + (wiersze.length ? `<table><thead><tr><th>Lekcja</th>
        <th>Frekwencja ${wiersze.some((w) => w.brakFr && !w.zapis) ? '<button class="maly" data-a="wszyscy">wszyscy ob</button>' : ''}</th>
        <th style="width:${kolDod ? 50 : 70}%">Temat</th>${kolDod ? '<th>Dodatkowe <span class="szary">· kliknij, by pominąć w tej lekcji</span></th>' : ''}<th></th></tr></thead><tbody>
        ${wiersze.map((w) => w.zapis ? `<tr class="zapisany">
          <td><b>${esc(dzien(w.l.data))}</b><br><span class="szary">${esc(w.l.godziny)}</span></td>
          <td class="frek">${w.brakFr ? `<span class="fr jest ${w.zapis.ob === 'ob' ? 'ob' : 'nb'}">${{ ob: 'obecny', nb: 'nieobecny', u: 'nieob. uspr.' }[w.zapis.ob]}</span>` : ''}</td>
          <td class="tekst">${esc(w.zapis.temat || w.l.temat)}</td>${kolDod ? '<td></td>' : ''}<td><span class="ok">✓ zapisano</span></td></tr>` : `<tr data-wiersz="${w.l.ts}">
          <td><b>${esc(dzien(w.l.data))}</b><br><span class="szary">${esc(w.l.godziny)}</span><br>
            ${w.przod ? '<span class="znacznik przod">do przodu</span>' : '<span class="znacznik brak">zaległa</span>'}</td>
          <td class="frek">${przyciskFr(w)}</td>
          <td>${w.l.temat ? `<span class="szary">wpisany:</span> ${esc(w.l.temat)}`
            : `<textarea class="temat ${w.recznie ? 'recznie' : ''}" data-ts="${w.l.ts}" rows="${Math.max(2, w.prop.split('\n').length)}">${esc(w.prop)}</textarea>
               ${w.recznie ? `<button class="maly" data-a="przywroc" data-ts="${w.l.ts}">przywróć propozycję</button>` : ''}`}</td>
          ${kolDod ? `<td class="dod">${w.l.temat ? '' : wybraneDodatki.map((i) => `<button class="chip maly ${w.dodatki.has(i) ? 'wl' : ''}" data-ts="${w.l.ts}" data-wiersz-dodatek="${i}">${esc(dodatki[i].t)}</button>`).join('')}</td>` : ''}
          <td><button class="zapisz" data-zapisz="${w.l.ts}" title="Zapisz tylko tę lekcję">Zapisz</button></td>
        </tr>`).join('')}</tbody></table>` : '<div class="pusto">✓ W tym zakresie dat nie ma braków.</div>');
      const zostalo = wiersze.filter((w) => !w.zapis);
      const nTem = zostalo.filter((w) => !w.l.temat).length, nFr = zostalo.filter((w) => w.brakFr).length;
      stopka.hidden = false;
      stopka.innerHTML = `<span class="info">${zostalo.length ? `Do uzupełnienia: <b>${odm(nTem, ['temat', 'tematy', 'tematów'])}</b>, <b>${odm(nFr, ['frekwencja', 'frekwencje', 'frekwencji'])}</b>` : 'Wszystko uzupełnione'}${zapisane.size ? ` · <span class="ok">✓ zapisano: ${zapisane.size}</span>` : ''}</span>
        <button data-a="kopiuj">Kopiuj tematy</button>
        <button class="glowny" data-a="doKonca" ${zostalo.length ? '' : 'disabled'}>Uzupełnij do końca (${zostalo.length})</button>`;
      stopka.querySelector('[data-a="kopiuj"]').onclick = async (e) => {
        const b = e.currentTarget;
        await navigator.clipboard.writeText([...tresc.querySelectorAll('textarea.temat')].map((x) => x.value.trim()).join('\n\n'));
        b.textContent = 'Skopiowano ✓'; setTimeout(() => { b.textContent = 'Kopiuj tematy'; }, 2000);
      };
      stopka.querySelector('[data-a="doKonca"]').onclick = potwierdzWszystko;
    };

    // co zostanie zapisane dla wiersza – dokładnie to, co nauczyciel widzi w polach
    const doZapisu = (w) => ({
      w, temat: w.l.temat ? null : (tresc.querySelector(`textarea.temat[data-ts="${w.l.ts}"]`)?.value || '').trim(),
      typ: w.brakFr ? TYP_FR[w.ob] : null,
    });
    async function zapiszJeden({ w, temat, typ }) {
      if (temat === '') throw new Error(`${dzien(w.l.data)}: pusty temat – uzupełnij albo pomiń tę lekcję.`);
      if (temat) await zapiszTemat(w.l.edycja, temat);
      if (typ) {
        if (!w.c?.zapisUrl) throw new Error(`${dzien(w.l.data)}: brak kratki frekwencji dla tej lekcji.`);
        await zapiszFrekwencje(w.c.zapisUrl, typ);
      }
      zapisane.set(w.l.ts, { temat: temat || w.l.temat, ob: w.ob });
      reczne.delete(w.l.ts);
      // aktualizacja danych ucznia (lista uczniów, liczniki)
      const l = p.lekcje.find((x) => x.ts === w.l.ts);
      if (l && temat) l.temat = temat;
      const c = fr.get(w.l.ts);
      if (c && typ) c.stan = { 1: 'present', 2: 'absence', 3: 'explained-absence' }[typ];
      liczBraki(p);
    }
    async function zapiszListe(lista) {
      trwaZapis = true; bladZapisu = '';
      tresc.querySelector('.lista > .blad')?.remove();
      okno.classList.add('zapisuje');
      try {
        for (const [i, z] of lista.entries()) {
          stopka.querySelector('.info').textContent = `Zapisuję ${i + 1} z ${lista.length} – nie zamykaj karty…`;
          const tr = tresc.querySelector(`tr[data-wiersz="${z.w.l.ts}"]`);
          tr?.classList.add('trwa');
          const bz = tr?.querySelector('button.zapisz'); if (bz) bz.textContent = 'Zapisuję…';
          await zapiszJeden(z);
          tr?.classList.remove('trwa');
          // spokojne tempo: jedna lekcja na ~3–4 s, nigdy równolegle
          if (i < lista.length - 1) await new Promise((r) => setTimeout(r, PRZERWA_LEKCJE_MS));
        }
      } catch (e) {
        bladZapisu = (e.message || String(e)) + ' Pozostałe lekcje nie zostały zapisane.';
      } finally { trwaZapis = false; okno.classList.remove('zapisuje'); przelicz(); }
    }
    function potwierdzWszystko() {
      const lista = ostatnie.filter((w) => !w.zapis).map(doZapisu);
      const modal = document.createElement('div');
      modal.className = 'potwierdzenie';
      modal.innerHTML = `<div class="karta"><h2>Sprawdź zmiany przed zapisem (${lista.length})</h2>
        <div class="przewin"><table><thead><tr><th>Lekcja</th><th>Frekwencja</th><th>Temat</th></tr></thead><tbody>
        ${lista.map((z) => `<tr><td><b>${esc(dzien(z.w.l.data))}</b> <span class="szary">${esc(z.w.l.godziny)}</span></td>
          <td>${z.typ ? { 1: 'obecny', 2: 'nieobecny', 3: 'nieob. uspr.' }[z.typ] : '<span class="szary">bez zmian</span>'}</td>
          <td class="tekst">${z.temat === null ? '<span class="szary">bez zmian</span>' : esc(z.temat) || '<b class="braki">pusty temat!</b>'}</td></tr>`).join('')}
        </tbody></table></div>
        <div class="przyciski"><button data-a="anuluj">Wróć</button>
        <button class="glowny" data-a="zatwierdz">Zatwierdzam – zapisz ${odm(lista.length, ['lekcję', 'lekcje', 'lekcji'])}</button></div></div>`;
      okno.appendChild(modal);
      modal.onclick = (e) => { if (e.target === modal) modal.remove(); };
      modal.querySelector('[data-a="anuluj"]').onclick = () => modal.remove();
      modal.querySelector('[data-a="zatwierdz"]').onclick = () => { modal.remove(); zapiszListe(lista); };
      modal.querySelector('[data-a="anuluj"]').focus();
    }

    tresc.oninput = (e) => {
      if (e.target.closest('.pola')) return przelicz();
      if (e.target.matches('textarea.temat')) reczne.set(Number(e.target.dataset.ts), e.target.value); // bez przeliczania – nie gubi kursora
    };
    tresc.onclick = (e) => {
      const b = e.target.closest('button');
      if (!b || trwaZapis) return;
      const ts = Number(b.dataset.ts);
      if (b.dataset.dodaj) {
        const lista = tresc.querySelector(`[data-lista="${b.dataset.dodaj}"]`);
        lista.insertAdjacentHTML('beforeend', wierszPozycji({ nazwa: '', lekcji: b.dataset.dodaj === 'gamy' ? coG : coE }));
        lista.lastElementChild.querySelector('.nazwa').focus();
        return;
      }
      if (b.dataset.usun != null) { b.closest('.poz').remove(); return przelicz(); }
      if (b.dataset.zapisz) {
        const w = ostatnie.find((x) => x.l.ts === Number(b.dataset.zapisz));
        if (w) zapiszListe([doZapisu(w)]);
        return;
      }
      if (b.dataset.dodatek != null) {
        // zaznaczenie: dopisuje do wszystkich lekcji (także tych zmienianych ręcznie); odznaczenie: usuwa wszędzie
        const i = Number(b.dataset.dodatek), j = wybraneDodatki.indexOf(i);
        if (j >= 0) wybraneDodatki.splice(j, 1); else wybraneDodatki.push(i);
        b.classList.toggle('wl', j < 0);
        for (const zest of dodatkiLekcji.values()) j >= 0 ? zest.delete(i) : zest.add(i);
        reczne.clear();
      } else if (b.dataset.wierszDodatek != null) {
        const i = Number(b.dataset.wierszDodatek);
        const akt = new Set([...tresc.querySelectorAll(`[data-wiersz-dodatek][data-ts="${ts}"].wl`)].map((x) => Number(x.dataset.wierszDodatek)));
        akt.has(i) ? akt.delete(i) : akt.add(i);
        dodatkiLekcji.set(ts, akt);
        reczne.delete(ts);
      } else if (b.dataset.fr) {
        obecnosc.set(ts, b.dataset.fr);
        reczne.delete(ts);
      } else if (b.dataset.a === 'wszyscy') {
        obecnosc.clear();
      } else if (b.dataset.a === 'przywroc') {
        reczne.delete(ts);
      } else return;
      przelicz();
    };
    przelicz();
  }

  wczytajUczniow().catch(blad);
}

if (!/\.fryderyk\.edu\.pl$/.test(location.hostname)) { alert('Otwórz najpierw dziennik Fryderyk i zaloguj się.'); return; }
start(BIB);
})();
