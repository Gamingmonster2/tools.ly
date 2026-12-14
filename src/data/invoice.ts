/**
 * Invoice generator strings and shared data.
 *
 * The English and Arabic editions are separate pages, but the engine is the same. Every
 * label the user sees on screen and inside the printed invoice lives here, so the two
 * pages cannot drift apart and an Arabic invoice never shows an English caption.
 */

export type InvoiceLocale = "en" | "ar";

export interface InvoiceItem {
  description: string;
  qty: number;
  rate: number;
}

export interface InvoiceData {
  business: { name: string; email: string; phone: string; address: string };
  client: { name: string; email: string; address: string };
  meta: {
    number: string;
    issue: string;
    due: string;
    currency: string;
    taxLabel: string;
    taxRate: number;
    discount: number;
    notes: string;
    terms: string;
    credit: boolean;
    /** Arabic-Indic digits (٠١٢٣) instead of Western ones. Ignored in English. */
    arabicDigits?: boolean;
  };
  items: InvoiceItem[];
}

/** Currencies offered in the selector. Any ISO 4217 code still formats correctly. */
export const currencies: { code: string; en: string; ar: string }[] = [
  { code: "USD", en: "US dollar", ar: "دولار أمريكي" },
  { code: "EUR", en: "Euro", ar: "يورو" },
  { code: "GBP", en: "British pound", ar: "جنيه إسترليني" },
  { code: "LYD", en: "Libyan dinar", ar: "دينار ليبي" },
  { code: "AED", en: "UAE dirham", ar: "درهم إماراتي" },
  { code: "SAR", en: "Saudi riyal", ar: "ريال سعودي" },
  { code: "QAR", en: "Qatari riyal", ar: "ريال قطري" },
  { code: "KWD", en: "Kuwaiti dinar", ar: "دينار كويتي" },
  { code: "BHD", en: "Bahraini dinar", ar: "دينار بحريني" },
  { code: "OMR", en: "Omani rial", ar: "ريال عماني" },
  { code: "JOD", en: "Jordanian dinar", ar: "دينار أردني" },
  { code: "EGP", en: "Egyptian pound", ar: "جنيه مصري" },
  { code: "TND", en: "Tunisian dinar", ar: "دينار تونسي" },
  { code: "DZD", en: "Algerian dinar", ar: "دينار جزائري" },
  { code: "MAD", en: "Moroccan dirham", ar: "درهم مغربي" },
  { code: "TRY", en: "Turkish lira", ar: "ليرة تركية" },
  { code: "INR", en: "Indian rupee", ar: "روبية هندية" },
  { code: "CAD", en: "Canadian dollar", ar: "دولار كندي" },
  { code: "AUD", en: "Australian dollar", ar: "دولار أسترالي" },
  { code: "JPY", en: "Japanese yen", ar: "ين ياباني" },
  { code: "CNY", en: "Chinese yuan", ar: "يوان صيني" },
  { code: "CHF", en: "Swiss franc", ar: "فرنك سويسري" },
  { code: "NGN", en: "Nigerian naira", ar: "نيرة نيجيرية" },
  { code: "ZAR", en: "South African rand", ar: "راند جنوب أفريقي" },
  { code: "KES", en: "Kenyan shilling", ar: "شلن كيني" },
  { code: "BRL", en: "Brazilian real", ar: "ريال برازيلي" },
  { code: "MXN", en: "Mexican peso", ar: "بيزو مكسيكي" },
];

export const invoiceText = {
  en: {
    // ---- form ----
    businessLegend: "Your business",
    businessName: "Business name",
    email: "Email",
    phone: "Phone",
    optional: "(optional)",
    address: "Address",
    billToLegend: "Bill to",
    clientName: "Client name",
    clientEmail: "Client email",
    clientAddress: "Client address",
    detailsLegend: "Invoice details",
    invoiceNumber: "Invoice number",
    issueDate: "Issue date",
    dueDate: "Payment due",
    currency: "Currency",
    taxLabel: "Tax label",
    taxRate: "Tax rate (%)",
    discount: "Discount",
    amountWord: "(amount)",
    taxHint:
      "The tax rate applies to the subtotal after any discount. Leave it at 0 if you are not tax-registered.",
    lineItemsLegend: "Line items",
    addItem: "+ Add line item",
    itemDescription: "Description",
    qty: "Qty",
    rate: "Rate",
    removeItem: "Remove line item",
    notesLegend: "Notes & payment terms",
    notesLabel: "Notes to the client",
    termsLabel: "Payment details & terms",
    creditToggle: "Show a small “Created with Tools.ly” line at the bottom",
    arabicDigitsToggle: "Use Arabic-Indic digits (٠١٢٣)",
    livePreview: "Live preview",
    print: "Print / Save PDF",
    downloadHtml: "Download HTML",
    saveJson: "Save JSON",
    loadJson: "Load JSON",
    startBlank: "Start blank",
    previewHint:
      "The preview starts with example data so you can see the layout. Edit any field, or choose “Start blank” to clear it. Nothing is saved until you download a file.",
    panelFoot:
      "Every calculation happens in this tab. The invoice is not uploaded, stored or emailed by this site, and the print window is generated locally from the form above.",

    // ---- placeholders ----
    phBizName: "Northline Studio",
    phBizEmail: "hello@example.com",
    phBizPhone: "+1 555 0142",
    phBizAddress: "Street, city, postcode, country",
    phClientName: "Acme Trading Co.",
    phClientEmail: "accounts@example.com",
    phClientAddress: "Street, city, postcode, country",
    phNotes: "Thank you for your business.",
    phTerms: "Bank transfer within 14 days. Include the invoice number as the reference.",
    phItem: "What are you billing for?",

    // ---- document ----
    invoiceWord: "INVOICE",
    billedTo: "Billed to",
    docIssue: "Issue date",
    docDue: "Due date",
    thDescription: "Description",
    thQty: "Qty",
    thRate: "Rate",
    thAmount: "Amount",
    emptyRow: "Add a line item to see it here.",
    subtotal: "Subtotal",
    discountRow: "Discount",
    totalDue: "Total due",
    notesHeading: "Notes",
    termsHeading: "Payment details & terms",
    creditLine: "Created with the free invoice generator at",
    fallbackBusiness: "Your business name",
    fallbackClient: "Client name",
    fallbackItem: "Item",
    fallbackNumber: "INV-0001",
    dash: "—",

    // ---- status ----
    statusHtml: "HTML invoice downloaded. It opens on its own, without this site.",
    statusJson: "JSON saved. Use Load JSON to bring it back later.",
    statusLoaded: "Invoice data loaded. Check the dates and number before printing.",
    statusInvalid: "That file is not a valid invoice JSON export.",
    statusFileError: "The file could not be read.",
    statusCleared: "Cleared. Your example is no longer in the form.",
    statusBusinessTip: "Tip: add your business name before printing.",
    statusPrintOpened: "Print dialog opened. If nothing appears, use Download HTML instead.",
    statusPopups: "Allow pop-ups to print, or use Download HTML instead.",

    // ---- demo ----
    demo: {
      business: {
        name: "Northline Studio",
        email: "hello@northline.example",
        phone: "+1 555 0142",
        address: "18 Harbour Lane\nPortland, OR 97209\nUnited States",
      },
      client: {
        name: "Acme Trading Co.",
        email: "accounts@acme.example",
        address: "400 Market Street\nSan Francisco, CA 94111\nUnited States",
      },
      meta: {
        taxLabel: "Sales tax",
        taxRate: 8,
        notes: "Thank you for your business. Please quote the invoice number with your payment.",
        terms: "Bank transfer within 14 days.\nAccount: 0000 1234 5678 · Reference: the invoice number.",
      },
      items: [
        { description: "Brand identity design — logo, palette and type system", qty: 1, rate: 850 },
        { description: "Landing page build", qty: 12, rate: 65 },
      ],
    },
  },

  ar: {
    // ---- form ----
    businessLegend: "بياناتك",
    businessName: "اسم النشاط التجاري",
    email: "البريد الإلكتروني",
    phone: "الهاتف",
    optional: "(اختياري)",
    address: "العنوان",
    billToLegend: "الفاتورة إلى",
    clientName: "اسم العميل",
    clientEmail: "بريد العميل",
    clientAddress: "عنوان العميل",
    detailsLegend: "تفاصيل الفاتورة",
    invoiceNumber: "رقم الفاتورة",
    issueDate: "تاريخ الإصدار",
    dueDate: "تاريخ الاستحقاق",
    currency: "العملة",
    taxLabel: "اسم الضريبة",
    taxRate: "نسبة الضريبة (%)",
    discount: "الخصم",
    amountWord: "(مبلغ)",
    taxHint: "تُحسب الضريبة على المجموع الفرعي بعد الخصم. اتركها 0 إن لم تكن مسجّلاً ضريبياً.",
    lineItemsLegend: "بنود الفاتورة",
    addItem: "+ أضف بنداً",
    itemDescription: "الوصف",
    qty: "الكمية",
    rate: "السعر",
    removeItem: "احذف البند",
    notesLegend: "ملاحظات وشروط الدفع",
    notesLabel: "ملاحظات للعميل",
    termsLabel: "تفاصيل الدفع والشروط",
    creditToggle: "أظهر سطر «أُنشئت بواسطة Tools.ly» أسفل الفاتورة",
    arabicDigitsToggle: "استخدم الأرقام العربية (٠١٢٣)",
    livePreview: "معاينة مباشرة",
    print: "طباعة / حفظ PDF",
    downloadHtml: "تنزيل HTML",
    saveJson: "حفظ JSON",
    loadJson: "تحميل JSON",
    startBlank: "ابدأ فارغة",
    previewHint:
      "تبدأ المعاينة ببيانات تجريبية حتى ترى الشكل. عدّل أي حقل، أو اختر «ابدأ فارغة» لمسحها. لا يُحفظ شيء حتى تنزّل ملفاً.",
    panelFoot:
      "كل الحسابات تجري داخل هذا التبويب. لا يُرفع إلى أي خادم ولا يُخزَّن ولا يُرسل بالبريد، ونافذة الطباعة تُنشأ محلياً من النموذج أعلاه.",

    // ---- placeholders ----
    phBizName: "استوديو النخيل للتصميم",
    phBizEmail: "hello@example.com",
    phBizPhone: "+218 91 000 0000",
    phBizAddress: "الشارع، المدينة، الرمز البريدي، الدولة",
    phClientName: "شركة الأفق التجارية",
    phClientEmail: "accounts@example.com",
    phClientAddress: "الشارع، المدينة، الرمز البريدي، الدولة",
    phNotes: "شكراً لتعاملكم معنا.",
    phTerms: "تحويل بنكي خلال 14 يوماً، مع ذكر رقم الفاتورة كمرجع.",
    phItem: "وصف الخدمة أو المنتج",

    // ---- document ----
    invoiceWord: "فاتورة",
    billedTo: "إلى",
    docIssue: "تاريخ الإصدار",
    docDue: "تاريخ الاستحقاق",
    thDescription: "الوصف",
    thQty: "الكمية",
    thRate: "السعر",
    thAmount: "المبلغ",
    emptyRow: "أضف بنداً ليظهر هنا.",
    subtotal: "المجموع الفرعي",
    discountRow: "الخصم",
    totalDue: "الإجمالي المستحق",
    notesHeading: "ملاحظات",
    termsHeading: "تفاصيل الدفع والشروط",
    creditLine: "أُنشئت بواسطة منشئ الفواتير المجاني في",
    fallbackBusiness: "اسم النشاط التجاري",
    fallbackClient: "اسم العميل",
    fallbackItem: "بند",
    fallbackNumber: "INV-0001",
    dash: "—",

    // ---- status ----
    statusHtml: "تم تنزيل الفاتورة بصيغة HTML. تُفتح وحدها دون هذا الموقع.",
    statusJson: "تم حفظ JSON. استخدم «تحميل JSON» لإعادتها لاحقاً.",
    statusLoaded: "تم تحميل بيانات الفاتورة. راجع التاريخ والرقم قبل الطباعة.",
    statusInvalid: "هذا الملف ليس تصدير JSON صالحاً لفاتورة.",
    statusFileError: "تعذّرت قراءة الملف.",
    statusCleared: "تم المسح. لم تعد بيانات المثال في النموذج.",
    statusBusinessTip: "نصيحة: أضف اسم النشاط التجاري قبل الطباعة.",
    statusPrintOpened: "فُتحت نافذة الطباعة. إن لم تظهر، استخدم «تنزيل HTML» بدلاً منها.",
    statusPopups: "اسمح بالنوافذ المنبثقة للطباعة، أو استخدم «تنزيل HTML».",

    // ---- demo ----
    demo: {
      business: {
        name: "استوديو النخيل للتصميم",
        email: "hello@nakhla.example",
        phone: "+218 91 000 0000",
        address: "شارع عمر المختار\nطرابلس، ليبيا",
      },
      client: {
        name: "شركة الأفق التجارية",
        email: "accounts@ufuq.example",
        address: "طريق المطار\nبنغازي، ليبيا",
      },
      meta: {
        taxLabel: "ضريبة",
        taxRate: 0,
        notes: "شكراً لتعاملكم معنا. يُرجى ذكر رقم الفاتورة عند الدفع.",
        terms: "تحويل بنكي خلال 14 يوماً.\nالحساب: 0000 1234 5678 · المرجع: رقم الفاتورة.",
      },
      items: [
        { description: "تصميم الهوية البصرية — الشعار والألوان والخطوط", qty: 1, rate: 850 },
        { description: "بناء صفحة هبوط", qty: 12, rate: 65 },
      ],
    },
  },
} as const;

export type InvoiceText = (typeof invoiceText)["en"];
