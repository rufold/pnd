---
title: "{{ replace .File.ContentBaseName "-" " " | title }}"
date: {{ .Date | time.Format "2006-01-02" }}
description: ""
persons: []
---

<!-- Wklej link do filmu w osobnej linii, np.:
<https://www.facebook.com/reel/1234567890>
<https://www.youtube.com/watch?v=XXXXXXXXXXX>
Jeśli Facebook nie pozwala osadzić filmu (np. przez muzykę), dopisz #link na końcu:
<https://www.facebook.com/reel/1234567890#link> - kafelek otworzy film na Facebooku.
Wersja angielska (opcjonalna): plik o tej samej nazwie z końcówką .en.md -->
