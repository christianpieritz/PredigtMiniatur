// === SCHALTER: PREDIGTMINIATUREN AUF DER STARTSEITE ===
//
// "ja"    Die Startseite zeigt die aktuelle Predigtminiatur.
// "nein"  Die Startseite zeigt den StrandBegleiter mit den Stationen für die Urlauber.
//
// Die Predigtseiten selbst bleiben immer über ihren Link erreichbar.

const predigtenZeigen = "nein";


// === SCHALTER: LEBENSTHEMEN AUF DER STARTSEITE ===
//
// "ja"    Auf der Startseite steht „Oder sag mir: Was ist gerade bei dir dran?“ mit dem Link zu den Lebensthemen.
// "nein"  Auf der Startseite steht „Nimm dir einen Moment für dich.“
//
// Die Seite lebensthemen.html selbst bleibt immer über ihren Link erreichbar.

const lebensthemenZeigen = "nein";


// === LISTE DER PREDIGTMINIATUREN ===
//
// Jede Zeile ist ein Sonn- oder Feiertag.
// Steht bei link nichts zwischen den Anführungszeichen, fehlt die Predigt noch.
// Die Startseite überspringt diese Tage.
//
// Neue Predigt:   vorschau und link ausfüllen, zum Beispiel link: "sonntage/ostern.html"
//                 stichwort ist der Name auf der Startseite und auf der Übersichtsseite alles.html.
//                 Sobald ein link da ist, erscheint die Predigt dort von selbst.
//
// Neues Jahr:     nur das Datum ändern, alles andere bleibt.
//                 Im Advent die Zeilen von Neujahr bis Ewigkeitssonntag,
//                 im Januar die Zeilen von Advent und Weihnachten.
//                 Kommt ein Tag im neuen Jahr nicht vor, bleibt das alte Datum stehen.
//
// Das Datum steht als Jahr-Monat-Tag, zum Beispiel 2027-01-10.
// Die Übersichtsseite alles.html zeigt die Tage in der Reihenfolge der Zeilen.
// Für die Startseite ist die Reihenfolge egal.
// Nur wenn zwei Tage dasselbe Datum haben, zeigt die Startseite den unteren.

const predigten = [

    // --- Weihnachtszeit und Epiphanias ---
    { datum: "2027-01-01", titel: "Neujahr",                        stichwort: "Beflügelt ins Neujahr",      vorschau: "Beflügelt ins neue Jahr", link: "sonntage/neujahr.html" },
    { datum: "2027-01-03", titel: "2. Sonntag n. dem Christfest",   stichwort: "Falsche Floskeln",           vorschau: "Danke – keine Ursache?", link: "sonntage/floskeln.html" },
    { datum: "2027-01-06", titel: "Epiphanias",                     stichwort: "Epiphanias",                 vorschau: "Sternsinger unterwegs...", link: "sonntage/epiphanias.html" },
    { datum: "2027-01-10", titel: "1. Sonntag n. Epiphanias",       stichwort: "Chaos",                      vorschau: "Ordnung ist Schöpfung.", link: "sonntage/chaos.html" },
    { datum: "2027-01-17", titel: "2. Sonntag n. Epiphanias",       stichwort: "Wasser zu Wein",             vorschau: "Wasser zu Wein – eine Anleitung", link: "sonntage/wasserzuwein.html" },
    { datum: "2027-01-24", titel: "3. Sonntag n. Epiphanias",       stichwort: "Nabelschau",                 vorschau: "Hatten Adam und Eva einen Bauchnabel?", link: "sonntage/nabelschau.html" },
    { datum: "2027-01-31", titel: "Letzter Sonntag n. Epiphanias",  stichwort: "Verklärung",                 vorschau: "Verklärt aus der Wäsche gucken", link: "sonntage/verklaerung.html" },

    // --- Passionszeit ---
    { datum: "2030-02-03", titel: "5. Sonntag v. der Passionszeit", stichwort: "Jesus ist der Herr",         vorschau: "Im Alltag gibt es viele Herren...", link: "sonntage/herr.html" },
    { datum: "2028-02-06", titel: "4. Sonntag v. der Passionszeit", stichwort: "Schlaflos",                  vorschau: "Den Seinen gibt’s der Herr im Schlaf!?", link: "sonntage/schlaflos.html" },
    { datum: "2028-02-13", titel: "Septuagesimä",                   stichwort: "Scheel",                     vorschau: "Können wir noch gönnen?", link: "sonntage/scheel.html" },
    { datum: "2028-02-20", titel: "Sexagesimä",                     stichwort: "Mittelmaß",                  vorschau: "Sei kein Durchschnitt...", link: "sonntage/mittelmass.html" },
    { datum: "2027-02-07", titel: "Estomihi",                       stichwort: "Christliche Trotzköpfe",     vorschau: "Christsein als lebenslange Trotzphase?", link: "sonntage/trotzkoepfe.html" },
    { datum: "2027-02-10", titel: "Aschermittwoch",                 stichwort: "Aufkreuzen mit Passion",     vorschau: "Im Zickzack gegen den Wind...", link: "sonntage/aufkreuzen.html" },
    { datum: "2027-02-14", titel: "Invokavit",                      stichwort: "Klagen wie Hiob",            vorschau: "Wo ist dein Leben beklagenswert?", link: "sonntage/hiob.html" },
    { datum: "2027-02-14", titel: "Valentinstag",                   stichwort: "Biblische Komplimente",      vorschau: "Diese Woche schon Komplimente gemacht?", link: "sonntage/komplimente.html" },
    { datum: "2027-02-21", titel: "Reminiszere",                    stichwort: "Wider die Segensdemenz",     vorschau: "Hast du alle guten Taten Gottes beisammen?", link: "sonntage/segensdemenz.html" },
    { datum: "2027-02-28", titel: "Okuli",                          stichwort: "Fassung",                    vorschau: "Im Stern steckt schon das Kreuz...", link: "sonntage/fassung.html" },
    { datum: "2027-03-07", titel: "Lätare",                         stichwort: "Weckruf",                    vorschau: "Da ruft dich einer!", link: "sonntage/weckruf.html" },
    { datum: "2027-03-14", titel: "Judika",                         stichwort: "Auge um Auge",               vorschau: "Das gute Leben braucht mehr als Auge um Auge...", link: "sonntage/augeumauge.html" },
    { datum: "2027-03-21", titel: "Palmsonntag",                    stichwort: "Kipp•punkt•woche",           vorschau: "Wenn die Stimmung um(sich)schlägt...", link: "sonntage/kipppunktwoche.html" },
    { datum: "2027-03-25", titel: "Gründonnerstag",                 stichwort: "Gründonnerstag",             vorschau: "Lebensmittel & Luxus beieinander", link: "sonntage/gruendonnerstag.html" },
    { datum: "2027-03-26", titel: "Karfreitag",                     stichwort: "Karfreitag",                 vorschau: "Mit Kreuzschmerzen im Herzen...", link: "sonntage/kreuzschmerzen.html" },
    { datum: "2027-03-27", titel: "Karsamstag",                     stichwort: "Er weckt mich alle Morgen",  vorschau: "Jeden Abend legen wir uns schlafen...", link: "sonntage/karsamstag.html" },

    // --- Ostern bis Pfingsten ---
    { datum: "2027-03-28", titel: "Ostersonntag",                   stichwort: "Ostersonntag",               vorschau: "Lass alle Hoffnung mitfahren", link: "sonntage/ostern.html" },
    { datum: "2027-03-29", titel: "Ostermontag",                    stichwort: "Laub aus dem Holz",          vorschau: "Wie kommt das Laub aus dem Holz?", link: "sonntage/laub.html" },
    { datum: "2027-04-04", titel: "Quasimodogeniti",                stichwort: "Wohlgefallen",               vorschau: "Sätze, da geht der Himmel über uns auf...", link: "sonntage/wohlgefallen.html" },
    { datum: "2027-04-11", titel: "Miserikordias Domini",           stichwort: "HirtenSonntagsGlosse",       vorschau: "Wo kämen wir hin mit so einem guten Hirten...", link: "sonntage/hirten.html" },
    { datum: "2027-04-18", titel: "Jubilate",                       stichwort: "Je & Je",                    vorschau: "Je oller – je doller!", link: "sonntage/jeundje.html" },
    { datum: "2027-04-25", titel: "Kantate",                        stichwort: "Glauben bekennen",           vorschau: "Was ist gerade dein Ohrwurm?", link: "sonntage/bekennen.html" },
    { datum: "2027-05-01", titel: "Tag der Arbeit",                 stichwort: "Keine Zeit",                 vorschau: "Lebst du, um zu arbeiten?", link: "sonntage/keinezeit.html" },
    { datum: "2027-05-02", titel: "Rogate",                         stichwort: "Beten",                      vorschau: "Wen würdest du gern mal ins Gebet nehmen?", link: "sonntage/beten.html" },
    { datum: "2027-05-06", titel: "Christi Himmelfahrt",            stichwort: "Himmelfahrt",                vorschau: "Jesus macht sich aus dem Staub...", link: "sonntage/himmelfahrt.html" },
    { datum: "2027-05-09", titel: "Exaudi",                         stichwort: "Wem wir gehören",            vorschau: "Worauf hörst du im lauten Alltag?", link: "sonntage/gehoeren.html" },
    { datum: "2027-05-16", titel: "Pfingstsonntag",                 stichwort: "Digitale Pfingsten",         vorschau: "Ein himmlisches Update für alle...", link: "sonntage/pfingsten.html" },
    { datum: "2027-05-17", titel: "Pfingstmontag",                  stichwort: "",                           vorschau: "", link: "" },

    // --- Trinitatiszeit ---
    { datum: "2027-05-23", titel: "Trinitatis",                     stichwort: "Trinitätsrechner",           vorschau: "1 + 1 + 1 = 1?", link: "sonntage/trinitaetsrechner.html" },
    { datum: "2027-05-30", titel: "1. Sonntag n. Trinitatis",       stichwort: "Wenn … Dann!",               vorschau: "Wenn ich mich mühe, dann muss es doch gelingen?", link: "sonntage/wenn.html" },
    { datum: "2027-06-06", titel: "2. Sonntag n. Trinitatis",       stichwort: "Herberge",                   vorschau: "Anreise zum Glauben, beherztes Klopfen...", link: "sonntage/herberge.html" },
    { datum: "2027-06-13", titel: "3. Sonntag n. Trinitatis",       stichwort: "Verlorene Söhne",            vorschau: "Leerer Kühlschrank, volles Herz...", link: "sonntage/soehne.html" },
    { datum: "2027-06-20", titel: "4. Sonntag n. Trinitatis",       stichwort: "Barmherzig",                 vorschau: "Wie herzerwärmend bist du so?", link: "sonntage/barmherzig.html" },
    { datum: "2027-06-27", titel: "5. Sonntag n. Trinitatis",       stichwort: "Weltfremd?",                 vorschau: "Weltfremd – oder Gottes fröhlicher Schalk?", link: "sonntage/weltfremd.html" },
    { datum: "2027-07-04", titel: "6. Sonntag n. Trinitatis",       stichwort: "Sich bekreuzigen",           vorschau: "Wenn du aus dem Bette fährst...", link: "sonntage/bekreuzigen.html" },
    { datum: "2027-07-11", titel: "7. Sonntag n. Trinitatis",       stichwort: "An den Brüsten des Trostes", vorschau: "Wenn es gut läuft, läuft es über...", link: "sonntage/trost.html" },
    { datum: "2027-07-18", titel: "8. Sonntag n. Trinitatis",       stichwort: "Der Leibhaftige",            vorschau: "Geht der ›Leibhaftige‹ um in der Welt?", link: "sonntage/leibhaftige.html" },
    { datum: "2027-07-25", titel: "9. Sonntag n. Trinitatis",       stichwort: "Menschheitsglaube",          vorschau: "Den Glauben an die Menschheit verloren?", link: "sonntage/menschheit.html" },
    { datum: "2027-08-01", titel: "10. Sonntag n. Trinitatis",      stichwort: "Psalm 117",                  vorschau: "Der kürzeste Psalm der Bibel...", link: "sonntage/psalm117.html" },
    { datum: "2027-08-08", titel: "11. Sonntag n. Trinitatis",      stichwort: "Unter uns",                  vorschau: "Gott – womöglich als Bückware...", link: "sonntage/unteruns.html" },
    { datum: "2027-08-15", titel: "12. Sonntag n. Trinitatis",      stichwort: "Springende Kälber",          vorschau: "Noch eingepfercht in den Stall des Alltags?", link: "sonntage/kaelber.html" },
    { datum: "2027-08-22", titel: "13. Sonntag n. Trinitatis",      stichwort: "Gottessouvenir",             vorschau: "Vier Buchstaben für deinen Alltag...", link: "sonntage/gottessouvenir.html" },
    { datum: "2027-08-29", titel: "14. Sonntag n. Trinitatis",      stichwort: "Himmelspost",                vorschau: "Du bist teuer in meinen Augen...", link: "sonntage/himmelspost.html" },
    { datum: "2027-09-05", titel: "15. Sonntag n. Trinitatis",      stichwort: "Sorgen",                     vorschau: "Große und kleine Lasten auf den Schultern...", link: "sonntage/sorgen.html" },
    { datum: "2027-09-12", titel: "16. Sonntag n. Trinitatis",      stichwort: "ZahnTod",                    vorschau: "Seit Ostern kaut Gevatter Tod auf der Felge...", link: "sonntage/zaehne.html" },
    { datum: "2027-09-19", titel: "17. Sonntag n. Trinitatis",      stichwort: "Untiefen",                   vorschau: "Wo kannst du über Wasser laufen?", link: "sonntage/untiefen.html" },
    { datum: "2027-09-26", titel: "18. Sonntag n. Trinitatis",      stichwort: "Gebote",                     vorschau: "Wenigstens die 10 Gebote gehalten?", link: "sonntage/gebote.html" },
    { datum: "2027-10-03", titel: "Erntedank",                      stichwort: "Erntedank",                  vorschau: "Was siehst du? Den Fleck?", link: "sonntage/erntedank.html" },
    { datum: "2028-10-22", titel: "19. Sonntag n. Trinitatis",      stichwort: "Ik hou van jou",             vorschau: "Wer hält viel von dir?", link: "sonntage/ikhouvanjou.html" },
    { datum: "2027-10-10", titel: "20. Sonntag n. Trinitatis",      stichwort: "Poesie des Alters",          vorschau: "Wenn der Mandelbaum blüht...", link: "sonntage/poesiedesalters.html" },
    { datum: "2027-10-17", titel: "21. Sonntag n. Trinitatis",      stichwort: "Gott bekriegt den Krieg",    vorschau: "Schwerter zu Pflugscharen – oder umgekehrt?", link: "sonntage/krieg.html" },
    { datum: "2027-10-24", titel: "22. Sonntag n. Trinitatis",      stichwort: "Einsam",                     vorschau: "Wie eine Schildkröte im Panzer...", link: "sonntage/einsam.html" },
    { datum: "2029-11-04", titel: "23. Sonntag n. Trinitatis",      stichwort: "HerbstTrauer",               vorschau: "Was wäre, wenn man nichts verpasst?", link: "sonntage/herbsttrauer.html" },
    { datum: "2035-11-04", titel: "24. Sonntag n. Trinitatis",      stichwort: "",                           vorschau: "", link: "" },
    { datum: "2027-10-31", titel: "Reformationstag",                stichwort: "Reformationstag",            vorschau: "Nicht verzagt sein...", link: "sonntage/reformationstag.html" },

    // --- Ende des Kirchenjahres ---
    { datum: "2027-11-07", titel: "Drittletzter Sonntag",           stichwort: "Segen",                      vorschau: "Aufgespannt zwischen Himmel und Erde...", link: "sonntage/segen.html" },
    { datum: "2027-11-14", titel: "Vorletzter Sonntag",             stichwort: "Gottes Gericht",             vorschau: "Der Himmel, der ist, ist nicht der Himmel, der kommt...", link: "sonntage/gottesgericht.html" },
    { datum: "2027-11-17", titel: "Buß- und Bettag",                stichwort: "Buß- & Bettag",              vorschau: "Was nagt wie ein Wurm am Gewissen?", link: "sonntage/bettag.html" },
    { datum: "2027-11-21", titel: "Ewigkeitssonntag",               stichwort: "Totensonntag",               vorschau: "Gott hat keine Zeit, nur Zeit für uns...", link: "sonntage/ewigkeitssonntag.html" },

    // --- Advent und Weihnachten ---
    { datum: "2027-11-28", titel: "1. Advent",                      stichwort: "Advent",                     vorschau: "Schwanger gehen mit Gott...", link: "sonntage/advent.html" },
    { datum: "2027-12-05", titel: "2. Advent",                      stichwort: "Ankunft als Niederkunft",    vorschau: "Wem gibst du die Macht über dein Leben?", link: "sonntage/niederkunft.html" },
    { datum: "2027-12-06", titel: "Nikolaus",                       stichwort: "Nikolaus",                   vorschau: "In den Schuhen steckt, was Freude macht", link: "sonntage/nikolaus.html" },
    { datum: "2027-12-12", titel: "3. Advent",                      stichwort: "VerheißungsPsalm",           vorschau: "Das Volk, das im Finstern wandelt, sieht ein großes Licht...", link: "sonntage/verheissungspsalm.html" },
    { datum: "2027-12-19", titel: "4. Advent",                      stichwort: "Paradiesbaum",               vorschau: "Die Kugeln am Baum waren einmal Äpfel...", link: "sonntage/paradiesbaum.html" },
    { datum: "2027-12-24", titel: "Heiligabend",                    stichwort: "MitMenschlichkeit",          vorschau: "Auf Knien, auf Augenhöhe", link: "sonntage/mitmenschlichkeit.html" },
    { datum: "2027-12-25", titel: "1. Weihnachtstag",               stichwort: "Krippe",                     vorschau: "Mein Töchterchen geht zur KinderKrippe...", link: "sonntage/krippe.html" },
    { datum: "2027-12-26", titel: "2. Weihnachtstag",               stichwort: "Kippbild",                   vorschau: "Ochs und Esel im erbärmlichen Stall...", link: "sonntage/kippbild.html" },
    { datum: "2029-12-30", titel: "1. Sonntag n. dem Christfest",   stichwort: "Strohstern",                 vorschau: "Stroh zu Gold spinnen...", link: "sonntage/strohstern.html" },
    { datum: "2027-12-31", titel: "Altjahrsabend",                  stichwort: "Silvester",                  vorschau: "Was war? Was bleibt?", link: "sonntage/silvester.html" },
];
