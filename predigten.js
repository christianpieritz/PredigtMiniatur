// === SCHALTER: PREDIGTMINIATUREN AUF DER STARTSEITE ===
//
// "ja"    Die Startseite zeigt die aktuelle Predigtminiatur.
// "nein"  Die Startseite zeigt den StrandBegleiter mit den Stationen für die Urlauber.
//
// Die Predigtseiten selbst bleiben immer über ihren Link erreichbar.

const predigtenZeigen = "nein";


// === LISTE DER PREDIGTMINIATUREN ===
//
// Jede Zeile ist ein Sonn- oder Feiertag.
// Steht bei link nichts zwischen den Anführungszeichen, fehlt die Predigt noch.
// Die Startseite überspringt diese Tage.
//
// Neue Predigt:   vorschau und link ausfüllen, zum Beispiel link: "sonntage/ostern.html"
//
// Neues Jahr:     nur das Datum ändern, alles andere bleibt.
//                 Im Advent die Zeilen von Neujahr bis Ewigkeitssonntag,
//                 im Januar die Zeilen von Advent und Weihnachten.
//                 Kommt ein Tag im neuen Jahr nicht vor, bleibt das alte Datum stehen.
//
// Das Datum steht als Jahr-Monat-Tag, zum Beispiel 2027-01-10.
// Die Reihenfolge der Zeilen ist egal.
// Nur wenn zwei Tage dasselbe Datum haben, zeigt die Startseite den unteren.

const predigten = [

    // --- Weihnachtszeit und Epiphanias ---
    { datum: "2027-01-01", titel: "Neujahr",                        vorschau: "Beflügelt ins neue Jahr", link: "sonntage/neujahr.html" },
    { datum: "2027-01-03", titel: "2. Sonntag n. dem Christfest",   vorschau: "Danke – keine Ursache?", link: "sonntage/floskeln.html" },
    { datum: "2027-01-06", titel: "Epiphanias",                     vorschau: "Sternsinger unterwegs...", link: "sonntage/epiphanias.html" },
    { datum: "2027-01-10", titel: "1. Sonntag n. Epiphanias",       vorschau: "Chaos...", link: "sonntage/chaos.html" },
    { datum: "2027-01-17", titel: "2. Sonntag n. Epiphanias",       vorschau: "Wasser zu Wein – eine Anleitung", link: "sonntage/wasserzuwein.html" },
    { datum: "2027-01-24", titel: "3. Sonntag n. Epiphanias",       vorschau: "Hatten Adam und Eva einen Bauchnabel?", link: "sonntage/nabelschau.html" },
    { datum: "2027-01-31", titel: "Letzter Sonntag n. Epiphanias",  vorschau: "Verklärt aus der Wäsche gucken", link: "sonntage/verklaerung.html" },

    // --- Passionszeit ---
    { datum: "2027-02-07", titel: "Estomihi",                       vorschau: "Christsein als lebenslange Trotzphase?", link: "sonntage/trotzkoepfe.html" },
    { datum: "2027-02-10", titel: "Aschermittwoch",                 vorschau: "Im Zickzack gegen den Wind...", link: "sonntage/aufkreuzen.html" },
    { datum: "2027-02-14", titel: "Invokavit",                      vorschau: "Wo ist dein Leben beklagenswert?", link: "sonntage/hiob.html" },
    { datum: "2027-02-14", titel: "Valentinstag",                   vorschau: "Diese Woche schon Komplimente gemacht?", link: "sonntage/komplimente.html" },
    { datum: "2027-02-21", titel: "Reminiszere",                    vorschau: "Hast du alle guten Taten Gottes beisammen?", link: "sonntage/segensdemenz.html" },
    { datum: "2027-02-28", titel: "Okuli",                          vorschau: "Im Stern steckt schon das Kreuz...", link: "sonntage/fassung.html" },
    { datum: "2027-03-07", titel: "Lätare",                         vorschau: "Da ruft dich einer!", link: "sonntage/weckruf.html" },
    { datum: "2027-03-14", titel: "Judika",                         vorschau: "Das gute Leben braucht mehr als Auge um Auge...", link: "sonntage/augeumauge.html" },
    { datum: "2027-03-21", titel: "Palmsonntag",                    vorschau: "Wenn die Stimmung um(sich)schlägt...", link: "sonntage/kipppunktwoche.html" },
    { datum: "2027-03-25", titel: "Gründonnerstag",                 vorschau: "Lebensmittel & Luxus beieinander", link: "sonntage/gruendonnerstag.html" },
    { datum: "2027-03-26", titel: "Karfreitag",                     vorschau: "Mit Kreuzschmerzen im Herzen...", link: "sonntage/kreuzschmerzen.html" },
    { datum: "2027-03-27", titel: "Karsamstag",                     vorschau: "Jeden Abend legen wir uns schlafen...", link: "sonntage/karsamstag.html" },

    // --- Ostern bis Pfingsten ---
    { datum: "2027-03-28", titel: "Ostersonntag",                   vorschau: "Lass alle Hoffnung mitfahren", link: "sonntage/ostern.html" },
    { datum: "2027-03-29", titel: "Ostermontag",                    vorschau: "Wie kommt das Laub aus dem Holz?", link: "sonntage/laub.html" },
    { datum: "2027-04-04", titel: "Quasimodogeniti",                vorschau: "Sätze, da geht der Himmel über uns auf...", link: "sonntage/wohlgefallen.html" },
    { datum: "2027-04-11", titel: "Miserikordias Domini",           vorschau: "Wo kämen wir hin mit so einem guten Hirten...", link: "sonntage/hirten.html" },
    { datum: "2027-04-18", titel: "Jubilate",                       vorschau: "Je oller – je doller!", link: "sonntage/jeundje.html" },
    { datum: "2027-04-25", titel: "Kantate",                        vorschau: "Was ist gerade dein Ohrwurm?", link: "sonntage/bekennen.html" },
    { datum: "2027-05-01", titel: "Tag der Arbeit",                 vorschau: "Lebst du, um zu arbeiten?", link: "sonntage/keinezeit.html" },
    { datum: "2027-05-02", titel: "Rogate",                         vorschau: "Wen würdest du gern mal ins Gebet nehmen?", link: "sonntage/beten.html" },
    { datum: "2027-05-06", titel: "Christi Himmelfahrt",            vorschau: "Jesus macht sich aus dem Staub...", link: "sonntage/himmelfahrt.html" },
    { datum: "2027-05-09", titel: "Exaudi",                         vorschau: "Worauf hörst du im lauten Alltag?", link: "sonntage/gehoeren.html" },
    { datum: "2027-05-16", titel: "Pfingstsonntag",                 vorschau: "Ein himmlisches Update für alle...", link: "sonntage/pfingsten.html" },
    { datum: "2027-05-17", titel: "Pfingstmontag",                  vorschau: "", link: "" },

    // --- Trinitatiszeit ---
    { datum: "2027-05-23", titel: "Trinitatis",                     vorschau: "1 + 1 + 1 = 1?", link: "sonntage/trinitaetsrechner.html" },
    { datum: "2027-05-30", titel: "1. Sonntag n. Trinitatis",       vorschau: "Wenn ich mich mühe, dann muss es doch gelingen?", link: "sonntage/wenn.html" },
    { datum: "2027-06-06", titel: "2. Sonntag n. Trinitatis",       vorschau: "Anreise zum Glauben, beherztes Klopfen...", link: "sonntage/herberge.html" },
    { datum: "2027-06-13", titel: "3. Sonntag n. Trinitatis",       vorschau: "Leerer Kühlschrank, volles Herz...", link: "sonntage/soehne.html" },
    { datum: "2027-06-20", titel: "4. Sonntag n. Trinitatis",       vorschau: "Wie herzerwärmend bist du so?", link: "sonntage/barmherzig.html" },
    { datum: "2027-06-27", titel: "5. Sonntag n. Trinitatis",       vorschau: "Weltfremd – oder Gottes fröhlicher Schalk?", link: "sonntage/weltfremd.html" },
    { datum: "2027-07-04", titel: "6. Sonntag n. Trinitatis",       vorschau: "Wenn du aus dem Bette fährst...", link: "sonntage/bekreuzigen.html" },
    { datum: "2027-07-11", titel: "7. Sonntag n. Trinitatis",       vorschau: "Wenn es gut läuft, läuft es über...", link: "sonntage/trost.html" },
    { datum: "2027-07-18", titel: "8. Sonntag n. Trinitatis",       vorschau: "Geht der ›Leibhaftige‹ um in der Welt?", link: "sonntage/leibhaftige.html" },
    { datum: "2027-07-25", titel: "9. Sonntag n. Trinitatis",       vorschau: "", link: "" },
    { datum: "2027-08-01", titel: "10. Sonntag n. Trinitatis",      vorschau: "", link: "" },
    { datum: "2027-08-08", titel: "11. Sonntag n. Trinitatis",      vorschau: "", link: "" },
    { datum: "2027-08-15", titel: "12. Sonntag n. Trinitatis",      vorschau: "", link: "" },
    { datum: "2027-08-22", titel: "13. Sonntag n. Trinitatis",      vorschau: "", link: "" },
    { datum: "2027-08-29", titel: "14. Sonntag n. Trinitatis",      vorschau: "", link: "" },
    { datum: "2027-09-05", titel: "15. Sonntag n. Trinitatis",      vorschau: "Große und kleine Lasten auf den Schultern...", link: "sonntage/sorgen.html" },
    { datum: "2027-09-12", titel: "16. Sonntag n. Trinitatis",      vorschau: "", link: "" },
    { datum: "2027-09-19", titel: "17. Sonntag n. Trinitatis",      vorschau: "", link: "" },
    { datum: "2027-09-26", titel: "18. Sonntag n. Trinitatis",      vorschau: "", link: "" },
    { datum: "2027-10-03", titel: "Erntedank",                      vorschau: "", link: "" },
    { datum: "2027-10-10", titel: "20. Sonntag n. Trinitatis",      vorschau: "", link: "" },
    { datum: "2027-10-17", titel: "21. Sonntag n. Trinitatis",      vorschau: "", link: "" },
    { datum: "2027-10-24", titel: "22. Sonntag n. Trinitatis",      vorschau: "", link: "" },
    { datum: "2027-10-31", titel: "23. Sonntag n. Trinitatis",      vorschau: "", link: "" },
    { datum: "2027-10-31", titel: "Reformationstag",                vorschau: "", link: "" },

    // --- Ende des Kirchenjahres ---
    { datum: "2027-11-07", titel: "Drittletzter Sonntag",           vorschau: "", link: "" },
    { datum: "2027-11-14", titel: "Vorletzter Sonntag",             vorschau: "", link: "" },
    { datum: "2027-11-17", titel: "Buß- und Bettag",                vorschau: "", link: "" },
    { datum: "2027-11-21", titel: "Ewigkeitssonntag",               vorschau: "", link: "" },

    // --- Advent und Weihnachten ---
    { datum: "2027-11-28", titel: "1. Advent",                      vorschau: "", link: "" },
    { datum: "2027-12-05", titel: "2. Advent",                      vorschau: "", link: "" },
    { datum: "2027-12-06", titel: "Nikolaus",                       vorschau: "In den Schuhen steckt, was Freude macht", link: "sonntage/nikolaus.html" },
    { datum: "2027-12-12", titel: "3. Advent",                      vorschau: "", link: "" },
    { datum: "2027-12-19", titel: "4. Advent",                      vorschau: "", link: "" },
    { datum: "2027-12-24", titel: "Heiligabend",                    vorschau: "Auf Knien, auf Augenhöhe", link: "sonntage/mitmenschlichkeit.html" },
    { datum: "2027-12-25", titel: "1. Weihnachtstag",               vorschau: "Mein Töchterchen geht zur KinderKrippe...", link: "sonntage/krippe.html" },
    { datum: "2027-12-26", titel: "2. Weihnachtstag",               vorschau: "Ochs und Esel im erbärmlichen Stall...", link: "sonntage/kippbild.html" },
    { datum: "2027-12-31", titel: "Altjahrsabend",                  vorschau: "Was war? Was bleibt?", link: "sonntage/silvester.html" },

    // --- Kommen 2027 nicht vor, hier steht das nächste Mal ---
    { datum: "2028-02-06", titel: "4. Sonntag v. der Passionszeit", vorschau: "Den Seinen gibt’s der Herr im Schlaf!?", link: "sonntage/schlaflos.html" },
    { datum: "2028-02-13", titel: "Septuagesimä",                   vorschau: "Können wir noch gönnen?", link: "sonntage/scheel.html" },
    { datum: "2028-02-20", titel: "Sexagesimä",                     vorschau: "Sei kein Durchschnitt...", link: "sonntage/mittelmass.html" },
    { datum: "2028-10-22", titel: "19. Sonntag n. Trinitatis",      vorschau: "", link: "" },
    { datum: "2029-12-30", titel: "1. Sonntag n. dem Christfest",   vorschau: "Stroh zu Gold spinnen...", link: "sonntage/strohstern.html" },
    { datum: "2030-02-03", titel: "5. Sonntag v. der Passionszeit", vorschau: "Im Alltag gibt es viele Herren...", link: "sonntage/herr.html" },
    { datum: "2035-11-04", titel: "24. Sonntag n. Trinitatis",      vorschau: "", link: "" },
];
