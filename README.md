# video-ingliz

Videodan ingliz tili: inglizcha–o'zbekcha darslar. Subtitr, Shadowing, Diktant va Bo'sh joy mashqlari.

Yig'ish bosqichi yo'q, oddiy statik sayt. Ishga tushirish:

```bash
python3 -m http.server 8000
```

- `index.html`: sahifa va uslub
- `darslar.js`: namuna darslar (fayl boshida YouTube darsi formati yozilgan)
- `lugat.js`: namuna darslar lug'ati va test savollari
- `ilova.js`: pleyerlar, subtitr o'qish va mashqlar

YouTube darslari faqat http(s) orqali ochilganda ishlaydi, `file://` orqali emas.
Foydalanuvchi qo'shgan darslar brauzerning `localStorage` xotirasida saqlanadi.
