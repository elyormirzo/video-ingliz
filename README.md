# TingLab

Videodan ingliz tili: inglizcha–o'zbekcha darslar. Subtitr, Shadowing, Diktant va Bo'sh joy mashqlari.

Yig'ish bosqichi yo'q, oddiy statik sayt. Ishga tushirish:

```bash
python3 -m http.server 8000
```

- `index.html`: sahifa va uslub
- `darslar.js`: namuna darslar (fayl boshida YouTube darsi formati yozilgan)
- `fayl.js`: qurilmadagi video va subtitr fayldan dars ochish (hech narsa yuborilmaydi)
- `mult.js`: hammaga ochiq multfilm videolari (YouTube pleyeri, o'z so'zlarimiz va test; multfilm matni qo'shilmaydi)
- `kino.js`: Multfilm va Kino bo'limlari (faqat ochiq litsenziyali filmlar), muqovalar `kino/` papkasida
- `lugat.js`: namuna darslar lug'ati va test savollari
- `ilova.js`: pleyerlar, subtitr o'qish va mashqlar

Yangi dars qo'shish: `darslar.js` ga dars (`yt`, `q`), `lugat.js` ga uning so'zlari va test savollari yoziladi.
Inglizcha matn YouTube transkriptidan (vaqtlari bilan) yoki SRT/VTT fayldan olinadi.

YouTube darslari faqat http(s) orqali ochilganda ishlaydi, `file://` orqali emas.
Foydalanuvchi qo'shgan darslar brauzerning `localStorage` xotirasida saqlanadi.
