// ده الملف الوحيد اللي بتعدّله علشان تضيف كتاب أو قسم.
// كل كتاب = مجلد جنب الملف ده فيه index.html
const SITE = { title: "Учимся с Дарьей", subtitle: "Русский язык" };

const SECTIONS = [
  {
    name: "4 класс",
    books: [
      {
        folder: "razvitie-rechi-4",                    // اسم المجلد
        title: "Развитие речи",
        about: "Облачко учит читать, рассказывать и писать",
        cover: "covers/razvitie-rechi-4.webp",         // صورة الغلاف
        lessons: [                                     // اختياري: اسم الدرس ورابطه داخل الكتاب
          ["Подготовка к изложению", "#urok1"],
          ["Сочинение по картине", "#urok2"],
          ["Устный анализ текста", "#urok3"],
          ["Пишем повествование", "#urok4"]
        ]
      }
    ]
  },
  {
    name: "5–10 класс",
    books: [
      {
        folder: "odnorodnye-oblachko",
        title: "Однородные члены предложения",
        about: "11 уровней с Облачком: правила, ловушки и финальный тест",
        cover: "covers/odnorodnye-oblachko.webp",
        lessons: []
      }
    ]
  },
  {
    name: "ЕГЭ",
    books: [
      {
        folder: "odnorodnye-ege",
        title: "Однородные члены предложения",
        about: "Скетчбук: теория и задания 8, 16 и 21 с разбором",
        cover: "covers/odnorodnye-ege.webp",
        lessons: []
      }
    ]
  }
];
