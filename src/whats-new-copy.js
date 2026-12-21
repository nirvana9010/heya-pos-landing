// Words for the What's new page, in English and Vietnamese (owner, 22 Dec
// 2026: a language toggle at the top, English by default). The Heya apps are
// in English, so button names stay in English in both languages and are
// written **like this** (shown in bold). Card payments are white-labelled:
// never name the payment provider here.

export const LANGS = [
  { id: "en", label: "English", html: "en-AU" },
  { id: "vi", label: "Tiếng Việt", html: "vi" },
];

export const UI = {
  en: {
    title: "What's new in Heya — Happy holidays",
    back: "Back to heyapos.com",
    language: "Language",
    eyebrow: "Happy holidays from Heya",
    heading: ["Thank you for", "a wonderful year"],
    intro:
      "Thank you for choosing Heya for your salon. Here is what is new this month. Each one takes a minute to try.",
    signoff: "From all of us at Heya",
    unwrap: (n) => `${n} new things to unwrap`,
    howTo: "How to try it",
    playStep: (n) => `Play step ${n}`,
    alsoNew: "Also new",
    alsoNewText: "These are already switched on for your salon.",
    helpHeading: "Need a hand?",
    helpText:
      "Message us and we will show you. We speak English and Vietnamese.",
    hours:
      "Our hours are reduced over the holidays, so we may take a little longer to reply.",
    whatsapp: "Message us on WhatsApp",
    call: (phone) => `Call ${phone}`,
    home: "Home",
    privacy: "Privacy",
  },
  vi: {
    title: "Heya có gì mới — Chúc mừng mùa lễ",
    back: "Về trang heyapos.com",
    language: "Ngôn ngữ",
    eyebrow: "Heya chúc bạn mùa lễ vui vẻ",
    heading: ["Cảm ơn bạn vì", "một năm tuyệt vời"],
    intro:
      "Cảm ơn bạn đã chọn Heya cho tiệm của mình. Đây là những điều mới trong tháng này. Mỗi tính năng chỉ mất một phút để thử.",
    signoff: "Thân chúc từ đội ngũ Heya",
    unwrap: (n) => `${n} điều mới chờ bạn khám phá`,
    howTo: "Cách làm",
    playStep: (n) => `Xem bước ${n}`,
    alsoNew: "Cũng mới có",
    alsoNewText: "Các tính năng này đã được bật sẵn cho tiệm của bạn.",
    helpHeading: "Cần giúp đỡ?",
    helpText:
      "Nhắn cho chúng tôi, chúng tôi sẽ chỉ bạn cách làm. Chúng tôi nói tiếng Anh và tiếng Việt.",
    hours:
      "Trong mùa lễ, giờ làm việc của chúng tôi ít hơn, nên có thể trả lời chậm hơn một chút.",
    whatsapp: "Nhắn qua WhatsApp",
    call: (phone) => `Gọi ${phone}`,
    home: "Trang chủ",
    privacy: "Quyền riêng tư",
  },
};

export const MAIN = [
  {
    id: "messages",
    clip: "messages",
    en: {
      eyebrow: "Messages",
      title: "Customers can reply to your texts",
      text: "Replies come into Messages, so you can answer straight away. Text credits now cost as little as 3c each.",
      label: "A salon opens Messages and replies to a customer.",
      steps: [
        "Open **Messages** in the menu.",
        "Tap a customer to see their texts.",
        "Type your reply, then tap **Send reply**.",
      ],
    },
    vi: {
      eyebrow: "Tin nhắn",
      title: "Khách có thể trả lời tin nhắn của bạn",
      text: "Tin trả lời hiện trong mục Messages, để bạn trả lời ngay. Tín dụng tin nhắn giờ chỉ từ 3 xu một tin.",
      label: "Tiệm mở Messages và trả lời khách.",
      steps: [
        "Mở **Messages** trong menu.",
        "Bấm vào tên khách để xem tin nhắn.",
        "Gõ câu trả lời, rồi bấm **Send reply**.",
      ],
    },
    extra: {
      clip: "text-credits",
      en: {
        title: "Buy text credits",
        label: "Buying text credits.",
        steps: [
          "In **Messages**, tap **Buy credits**.",
          "Pick a pack. Bigger packs cost less, down to 3c a text.",
        ],
      },
      vi: {
        title: "Mua tín dụng tin nhắn",
        label: "Mua tín dụng tin nhắn.",
        steps: [
          "Trong **Messages**, bấm **Buy credits**.",
          "Chọn một gói. Gói càng lớn càng rẻ, chỉ từ 3 xu một tin.",
        ],
      },
    },
  },
  {
    id: "products",
    clip: "products",
    en: {
      eyebrow: "Retail products",
      title: "Sell products in a few taps",
      text: "Keep a list of your products and prices, then pick them at checkout. No more typing prices.",
      label: "Adding a product, then picking it at checkout.",
      steps: [
        "Open **Products** and tap **Add product**.",
        "Type the name and price, then tap **Save product**.",
        "At checkout, tap **Add products** and pick it from the list.",
      ],
    },
    vi: {
      eyebrow: "Sản phẩm bán lẻ",
      title: "Bán sản phẩm chỉ với vài lần bấm",
      text: "Lưu danh sách sản phẩm và giá, rồi chọn khi tính tiền. Không cần gõ giá nữa.",
      label: "Thêm một sản phẩm, rồi chọn nó khi tính tiền.",
      steps: [
        "Mở **Products** và bấm **Add product**.",
        "Gõ tên và giá, rồi bấm **Save product**.",
        "Khi tính tiền, bấm **Add products** và chọn sản phẩm trong danh sách.",
      ],
    },
  },
  {
    id: "calendar",
    clip: "calendar",
    en: {
      eyebrow: "Calendar",
      title: "Move a booking to any day",
      text: "On a computer, right-click a booking for quick actions. No more dragging across weeks.",
      label: "Moving a booking to another day from its right-click menu.",
      steps: [
        "Right-click the booking and choose **Move**.",
        "Go to the new day.",
        "Tap the new time, then tap **Move booking**.",
      ],
    },
    vi: {
      eyebrow: "Lịch hẹn",
      title: "Dời lịch hẹn sang bất kỳ ngày nào",
      text: "Trên máy tính, bấm chuột phải vào lịch hẹn để làm nhanh. Không cần kéo qua nhiều tuần nữa.",
      label: "Dời lịch hẹn sang ngày khác bằng menu chuột phải.",
      steps: [
        "Bấm chuột phải vào lịch hẹn và chọn **Move**.",
        "Chuyển đến ngày mới.",
        "Bấm vào giờ mới, rồi bấm **Move booking**.",
      ],
    },
  },
  {
    id: "promotions",
    clip: "promotions",
    en: {
      eyebrow: "Promotions",
      title: "Run a deal on chosen days and times",
      text: "For example, 15% off on Tuesday mornings. It comes off the bill by itself.",
      label: "Creating a Tuesday morning promotion.",
      steps: [
        "Open **Marketing**, then **Promotions**, and tap **Create promotion**.",
        "Set the discount, for example 15% off.",
        "Under **When**, choose **Chosen days and times**, pick the days and hours, then tap **Create promotion**.",
      ],
    },
    vi: {
      eyebrow: "Khuyến mãi",
      title: "Chạy khuyến mãi vào ngày và giờ bạn chọn",
      text: "Ví dụ: giảm 15% vào sáng thứ Ba. Hệ thống tự trừ vào hóa đơn.",
      label: "Tạo khuyến mãi cho sáng thứ Ba.",
      steps: [
        "Mở **Marketing**, rồi **Promotions**, và bấm **Create promotion**.",
        "Đặt mức giảm, ví dụ giảm 15%.",
        "Ở mục **When**, chọn **Chosen days and times**, chọn ngày và giờ, rồi bấm **Create promotion**.",
      ],
    },
  },
  {
    id: "staff-levels",
    clip: "staff-levels",
    en: {
      eyebrow: "Staff levels",
      title: "Different prices for junior and senior staff",
      text: "Give each staff member a level. Each service can have its own price for each level.",
      label: "Setting a staff level and its service prices.",
      steps: [
        "Open **Staff**, edit a staff member and choose their **Price level**.",
        "Open **Services**, edit a service and set its **Price by level**.",
        "Book that staff member. Their level's price shows by itself.",
      ],
    },
    vi: {
      eyebrow: "Cấp bậc thợ",
      title: "Giá khác nhau cho thợ mới và thợ lâu năm",
      text: "Đặt cấp bậc cho từng thợ. Mỗi dịch vụ có thể có giá riêng cho từng cấp.",
      label: "Đặt cấp bậc cho thợ và giá dịch vụ theo cấp.",
      steps: [
        "Mở **Staff**, sửa thông tin một thợ và chọn **Price level**.",
        "Mở **Services**, sửa một dịch vụ và đặt **Price by level**.",
        "Đặt lịch với thợ đó. Giá theo cấp bậc tự hiện ra.",
      ],
    },
  },
];

export const MORE = [
  {
    id: "share-service",
    clip: "share-service",
    en: {
      eyebrow: "Shared services",
      title: "Share one service between two staff",
      text: "Two staff can share the money for one service, half each or any split.",
      label: "Sharing a service between two staff on a booking.",
      steps: [
        "Open the booking and tap the service.",
        "Tap **+ Share** and pick the second staff member.",
        "It splits half each. Change it if you like, then tap **Done**.",
      ],
    },
    vi: {
      eyebrow: "Chia dịch vụ",
      title: "Hai thợ cùng làm một dịch vụ",
      text: "Hai thợ có thể chia tiền của một dịch vụ, mỗi người một nửa hoặc tùy bạn chia.",
      label: "Chia một dịch vụ cho hai thợ trong lịch hẹn.",
      steps: [
        "Mở lịch hẹn và bấm vào dịch vụ.",
        "Bấm **+ Share** và chọn thợ thứ hai.",
        "Mặc định chia đôi. Bạn có thể đổi, rồi bấm **Done**.",
      ],
    },
  },
  {
    id: "credit-packs",
    clip: "credit-packs",
    en: {
      eyebrow: "Credit packs",
      title: "Sell prepaid credit with a bonus",
      text: "For example, the customer pays $100 and gets $120 to spend. It stays on their profile.",
      label: "Selling a credit pack to a customer.",
      steps: [
        "Set up a pack in **Settings**, **Payments**, **Account credit packs**.",
        "At checkout, tap **Add gift card**, then the **Credit pack** tab, and pick the pack.",
        "Take payment. The credit shows on the customer's profile.",
      ],
    },
    vi: {
      eyebrow: "Gói tín dụng",
      title: "Bán gói trả trước có tặng thêm",
      text: "Ví dụ: khách trả $100 và được $120 để dùng. Số tiền được lưu trong hồ sơ của khách.",
      label: "Bán gói tín dụng cho khách.",
      steps: [
        "Tạo gói trong **Settings**, **Payments**, **Account credit packs**.",
        "Khi tính tiền, bấm **Add gift card**, rồi chọn thẻ **Credit pack**, và chọn gói.",
        "Thu tiền. Số dư hiện trong hồ sơ của khách.",
      ],
    },
  },
  {
    id: "loyalty",
    clip: "loyalty",
    en: {
      eyebrow: "Loyalty",
      title: "More ways to reward regulars",
      text: "Give % off after a set spend, or a punch card that starts again. You can also limit rewards to one a day.",
      label: "Setting up a loyalty reward on the Loyalty page.",
      steps: [
        "Open **Loyalty** and choose **Punch Card** or **Points**.",
        "Add your rewards. Turn on starting the card again, or set **Most visits a day**.",
        "Tap **Save Changes**.",
      ],
    },
    vi: {
      eyebrow: "Khách hàng thân thiết",
      title: "Thêm cách thưởng cho khách quen",
      text: "Giảm % khi khách chi đủ số tiền, hoặc thẻ tích điểm tự bắt đầu lại. Bạn cũng có thể giới hạn mỗi ngày một lần.",
      label: "Cài đặt phần thưởng trong trang Loyalty.",
      steps: [
        "Mở **Loyalty** và chọn **Punch Card** hoặc **Points**.",
        "Thêm phần thưởng. Bật chế độ bắt đầu lại thẻ, hoặc đặt **Most visits a day**.",
        "Bấm **Save Changes**.",
      ],
    },
  },
  {
    id: "deposits",
    clip: "deposits",
    en: {
      eyebrow: "Deposits",
      title: "See every deposit in one place",
      text: "Who paid, for which booking, and when the money reaches your bank.",
      label: "The Deposits tab on the Sales page.",
      steps: [
        "Open **Sales**.",
        "Tap the **Deposits** tab.",
        "Each row shows who paid, the booking, and the day it reaches your bank.",
      ],
    },
    vi: {
      eyebrow: "Tiền cọc",
      title: "Xem mọi khoản tiền cọc ở một nơi",
      text: "Ai đã trả, cho lịch hẹn nào, và khi nào tiền về tài khoản ngân hàng của bạn.",
      label: "Thẻ Deposits trong trang Sales.",
      steps: [
        "Mở **Sales**.",
        "Bấm thẻ **Deposits**.",
        "Mỗi dòng cho biết ai đã trả, lịch hẹn nào, và ngày tiền về ngân hàng.",
      ],
    },
  },
];
