/* ============================================================
   📚 BOOK LIST — নতুন বই যোগ করতে শুধু এই ফাইলে একটা ব্লক যোগ করুন
   ------------------------------------------------------------
   নতুন বই যোগ করার নিয়ম:
   1. বইয়ের PDF ফাইলটা "books" ফোল্ডারে রাখুন
      (যেমন: books/my-new-book.pdf)
   2. বইয়ের কভারের ছবি "assets" ফোল্ডারে রাখুন
      (যেমন: assets/my-new-book-cover.jpg)
   3. নিচের তালিকায় আগের বইয়ের ব্লকটা কপি করে নতুন তথ্য বসান।
      প্রতিটা বইয়ের মাঝে কমা (,) দিতে ভুলবেন না।
   4. ফাইল সেভ করে GitHub-এ আপলোড করলেই ওয়েবসাইটে দেখা যাবে।
   ============================================================ */

const BOOKS = [
  {
    id: "outlaws-handbook",
    title: "The Outlaw's Handbook",
    subtitle: "Cyber Security & Ethical Hacking — Complete Kali Linux Guide (Bangla Edition)",
    cover: "assets/outlaw-cover.jpg",
    pdf: "books/the-outlaws-handbook.pdf",
    pages: 257,
    language: "বাংলা",
    category: "Cyber Security",
    badge: "FREE",
    description: "কলি লিনাক্স দিয়ে সাইবার সিকিউরিটি ও ইথিক্যাল হ্যাকিং শেখার সম্পূর্ণ গাইড — একদম শুরু থেকে হাতে-কলমে, সহজ বাংলায়।"
  },
  {
    id: "bible-of-linux",
    title: "Bible of Linux",
    subtitle: "1,300 Linux Commands — Complete Guide in Bengali",
    cover: "assets/bible-of-linux-cover.jpg",
    pdf: "books/bible-of-linux.pdf",
    pages: 1095,
    language: "বাংলা",
    category: "Linux",
    badge: "FREE",
    description: "১,৩০০টি Linux command-এর সম্পূর্ণ গাইড সহজ বাংলায় — প্রতিটা command-এর practical উদাহরণ আর সহজ ব্যাখ্যাসহ, একদম শুরু থেকে।"
  }

  /* নতুন বই এখানে যোগ করুন — উপরের ব্লকের পরে কমা দিয়ে, যেমন:
  ,{
    id: "networking-book",
    title: "Networking Handbook",
    subtitle: "Complete Networking Guide (Bangla Edition)",
    cover: "assets/networking-cover.jpg",
    pdf: "books/networking-handbook.pdf",
    pages: 200,
    language: "বাংলা",
    category: "Networking",
    badge: "FREE",
    description: "নেটওয়ার্কিং শেখার সহজ বাংলা গাইড।"
  }
  */
];
