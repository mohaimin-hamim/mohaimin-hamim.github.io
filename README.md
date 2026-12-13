# Mohaimin Hamim — Cyber Security & Networking Books

Free one-page website for the Bengali cyber security / networking books of
**Mohaimin Hamim**, hosted free forever on GitHub Pages:
**https://mohaimin-hamim.github.io**

- Black & red hacker theme, terminal typing effect, code rain
- Author sidebar with photo and English bio
- Side slide-bar with the author's books
- In-site book reader (PDF.js): page by page, page-flip animation + sound,
  zoom, keyboard arrows, swipe on mobile
- Translate button (English / বাংলা / हिन्दी / اردو / العربية / Español /
  Français / Deutsch / 中文 / 日本語) — the books themselves stay in Bengali
- Contact: contact.mohaimin@gmail.com

## নতুন বই যোগ করার নিয়ম (How to add a new book)

1. বইয়ের PDF ফাইলটা `books/` ফোল্ডারে রাখুন — যেমন `books/my-book.pdf`
   (ফাইলের নামে স্পেস রাখবেন না, ছোট হাতের ইংরেজি অক্ষর ব্যবহার করুন)
2. বইয়ের কভারের ছবি `assets/` ফোল্ডারে রাখুন — যেমন `assets/my-book-cover.jpg`
3. `js/books.js` ফাইলটা খুলে আগের বইয়ের ব্লক কপি করে নতুন বইয়ের
   তথ্য বসান (ফাইলের ভিতরেই উদাহরণ দেওয়া আছে)
4. GitHub-এ ফাইলগুলো আপলোড করলেই ১–২ মিনিটে ওয়েবসাইটে নতুন বই দেখা যাবে

## Files

| File | কাজ |
|---|---|
| `index.html` | মূল পেজ (হিরো, লেখক পরিচিতি, বইয়ের তালিকা, ফুটার) |
| `css/style.css` | ডিজাইন (ব্ল্যাক-রেড থিম) |
| `js/books.js` | বইয়ের তালিকা — নতুন বই এখানে যোগ হয় |
| `js/main.js` | টাইপিং এফেক্ট, স্লাইড বার, ট্রান্সলেট, বই রিডার |
| `assets/` | লেখকের ছবি ও বইয়ের কভার |
| `books/` | বইয়ের PDF ফাইল |

## Disclaimer

This website and the books published here are created purely for educational
purposes. The author does not encourage or support any illegal activity, and
bears no responsibility if anyone misuses the knowledge shared here.
