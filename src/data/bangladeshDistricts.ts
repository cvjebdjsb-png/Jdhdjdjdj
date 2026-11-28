export interface DistrictInfo {
  id: string;
  nameBn: string;
  nameEn: string;
  division: string;
  isDhaka: boolean;
  thanas: string[];
}

export const BANGLADESH_DISTRICTS: DistrictInfo[] = [
  // Dhaka Division
  {
    id: "dhaka",
    nameBn: "ঢাকা",
    nameEn: "Dhaka",
    division: "Dhaka",
    isDhaka: true,
    thanas: [
      "ধানমন্ডি", "মিরপুর", "গুলশান", "বনানী", "উত্তরা", "মোহাম্মদপুর", "মতিঝিল", "তেজগাঁও",
      "বাড্ডা", "খিলগাঁও", "যাত্রাবাড়ী", "লালবাগ", "পল্টন", "রমনা", "শাহবাগ", "সাভার",
      "ধামরাই", "কেরানীগঞ্জ", "নবাবগঞ্জ", "দোহার", "খিলক্ষেত", "ক্যান্টনমেন্ট", "ভাষানটেক", "কাফরুল"
    ]
  },
  {
    id: "gazipur",
    nameBn: "গাজীপুর",
    nameEn: "Gazipur",
    division: "Dhaka",
    isDhaka: false,
    thanas: ["গাজীপুর সদর", "কালিয়াকৈর", "শ্রীপুর", "কাপাসিয়া", "কালীগঞ্জ", "টঙ্গী"]
  },
  {
    id: "narayanganj",
    nameBn: "নারায়ণগঞ্জ",
    nameEn: "Narayanganj",
    division: "Dhaka",
    isDhaka: false,
    thanas: ["নারায়ণগঞ্জ সদর", "বন্দর", "রূপগঞ্জ", "সোনারগাঁও", "আড়াইহাজার", "ফতুল্লা", "সিদ্ধিরগঞ্জ"]
  },
  {
    id: "tangail",
    nameBn: "টাঙ্গাইল",
    nameEn: "Tangail",
    division: "Dhaka",
    isDhaka: false,
    thanas: ["টাঙ্গাইল সদর", "মির্জাপুর", "মধুপুর", "ঘাটাইল", "কালিহাতী", "সখিপুর", "ভূঞাপুর", "দেলদুয়ার", "গোপালপুর", "বাসাইল", "নাগরপুর", "ধনবাড়ী"]
  },
  {
    id: "narsingdi",
    nameBn: "নরসিংদী",
    nameEn: "Narsingdi",
    division: "Dhaka",
    isDhaka: false,
    thanas: ["নরসিংদী সদর", "পলাশ", "রায়পুরা", "বেলাবো", "মনোহরদী", "শিবপুর"]
  },
  {
    id: "kishoreganj",
    nameBn: "কিশোরগঞ্জ",
    nameEn: "Kishoreganj",
    division: "Dhaka",
    isDhaka: false,
    thanas: ["কিশোরগঞ্জ সদর", "ভৈরব", "করিমগঞ্জ", "বাজিতপুর", "হোসেনপুর", "কটিয়াদী", "কুলিয়ারচর", "নিকলী", "তাড়াইল", "ইটনা", "মিঠামইন", "অষ্টগ্রাম", "পাকুন্দিয়া"]
  },
  {
    id: "manikganj",
    nameBn: "মানিকগঞ্জ",
    nameEn: "Manikganj",
    division: "Dhaka",
    isDhaka: false,
    thanas: ["মানিকগঞ্জ সদর", "সিংগাইর", "শিবালয়", "ঘিওর", "হরিরামপুর", "সাটুরিয়া", "দৌলতপুর"]
  },
  {
    id: "munshiganj",
    nameBn: "মুন্সীগঞ্জ",
    nameEn: "Munshiganj",
    division: "Dhaka",
    isDhaka: false,
    thanas: ["মুন্সীগঞ্জ সদর", "টংগিবাড়ী", "সিরাজদিখান", "লৌহজং", "শ্রীনগর", "গজারিয়া"]
  },
  {
    id: "faridpur",
    nameBn: "ফরিদপুর",
    nameEn: "Faridpur",
    division: "Dhaka",
    isDhaka: false,
    thanas: ["ফরিদপুর সদর", "মধুখালী", "বোয়ালমারী", "আলফাডাঙ্গা", "নগরকান্দা", "ভাঙ্গা", "চরভদ্রাসন", "সদরপুর", "সালথা"]
  },
  {
    id: "gopalganj",
    nameBn: "গোপালগঞ্জ",
    nameEn: "Gopalganj",
    division: "Dhaka",
    isDhaka: false,
    thanas: ["গোপালগঞ্জ সদর", "কাটালীপাড়া", "কাশিয়ানী", "কোটালীপাড়া", "মুকসুদপুর", "টুঙ্গিপাড়া"]
  },
  {
    id: "madaripur",
    nameBn: "মাদারীপুর",
    nameEn: "Madaripur",
    division: "Dhaka",
    isDhaka: false,
    thanas: ["মাদারীপুর সদর", "শিবচর", "কালকিনি", "রাজৈর", "ডাসার"]
  },
  {
    id: "rajbari",
    nameBn: "রাজবাড়ী",
    nameEn: "Rajbari",
    division: "Dhaka",
    isDhaka: false,
    thanas: ["রাজবাড়ী সদর", "গোয়ালন্দ", "পাংশা", "বালিয়াকান্দি", "কালুখালী"]
  },
  {
    id: "shariatpur",
    nameBn: "শরীয়তপুর",
    nameEn: "Shariatpur",
    division: "Dhaka",
    isDhaka: false,
    thanas: ["শরীয়তপুর সদর", "জাজিরা", "নড়িয়া", "ভেদরগঞ্জ", "ডামুড্যা", "গোসাইরহাট"]
  },

  // Sylhet Division (Home of SLY SHOP - Moulvibazar, Juri!)
  {
    id: "moulvibazar",
    nameBn: "মৌলভীবাজার",
    nameEn: "Moulvibazar",
    division: "Sylhet",
    isDhaka: false,
    thanas: ["জুড়ী", "মৌলভীবাজার সদর", "শ্রীমঙ্গল", "কমলগঞ্জ", "কুলাউড়া", "রাজনগর", "বড়লেখা"]
  },
  {
    id: "sylhet",
    nameBn: "সিলেট",
    nameEn: "Sylhet",
    division: "Sylhet",
    isDhaka: false,
    thanas: ["সিলেট সদর", "দক্ষিণ সুরমা", "গোলাপগঞ্জ", "বিয়ানীবাজার", "বিশ্বনাথ", "ফেঞ্চুগঞ্জ", "বালাগঞ্জ", "ওসমানীনগর", "জৈন্তাপুর", "গোয়াইনঘাট", "কানাইঘাট", "জাকিরগঞ্জ", "কোম্পানীগঞ্জ"]
  },
  {
    id: "habiganj",
    nameBn: "হবিগঞ্জ",
    nameEn: "Habiganj",
    division: "Sylhet",
    isDhaka: false,
    thanas: ["হবিগঞ্জ সদর", "নবীগঞ্জ", "বাহুবল", "মাধবপুর", "চুনারুঘাট", "লাখাই", "বানিয়াচং", "আজমিরীগঞ্জ", "শায়েস্তাগঞ্জ"]
  },
  {
    id: "sunamganj",
    nameBn: "সুনামগঞ্জ",
    nameEn: "Sunamganj",
    division: "Sylhet",
    isDhaka: false,
    thanas: ["সুনামগঞ্জ সদর", "ছাতক", "জগন্নাথপুর", "দেরাই", "ধর্মপাশা", "তাহিরপুর", "বিশ্বম্ভরপুর", "দোয়ারাবাজার", "শাল্লা", "জামালগঞ্জ", "মধ্যনগর", "শান্তিগঞ্জ"]
  },

  // Chittagong Division
  {
    id: "chittagong",
    nameBn: "চট্টগ্রাম",
    nameEn: "Chattogram",
    division: "Chittagong",
    isDhaka: false,
    thanas: ["কোতোয়ালী", "পাঁচলাইশ", "খুলশী", "হালিশহর", "পতেঙ্গা", "চান্দগাঁও", "পাহাড়তলী", "ডবলমুরিং", "সীতাকুণ্ড", "মীরসরাই", "হাটহাজারী", "রাউজান", "রাঙ্গুনিয়া", "বোয়ালখালী", "পটিয়া", "আনোয়ারা", "চন্দনাইশ", "লোহাগাড়া", "বাঁশখালী", "সন্দ্বীপ", "ফটিকছড়ি", "কর্ণফুলী"]
  },
  {
    id: "coxsbazar",
    nameBn: "কক্সবাজার",
    nameEn: "Cox's Bazar",
    division: "Chittagong",
    isDhaka: false,
    thanas: ["কক্সবাজার সদর", "চকোরিয়া", "মহেশখালী", "টেকনাফ", "উখিয়া", "রামু", "কুতুবদিয়া", "পেকুয়া", "ঈদগাঁও"]
  },
  {
    id: "cumilla",
    nameBn: "কুমিল্লা",
    nameEn: "Cumilla",
    division: "Chittagong",
    isDhaka: false,
    thanas: ["কুমিল্লা আদর্শ সদর", "সদর দক্ষিণ", "দাউদকান্দি", "চান্দিনা", "লাকসাম", "বুড়িচং", "ব্রাহ্মণপাড়া", "চৌদ্দগ্রাম", "বরুড়া", "হোমনা", "মুরাদনগর", "মেঘনা", "তিতাস", "মনোহরগঞ্জ", "নাঙ্গলকোট", "দেবীদ্বার", "লালমাই"]
  },
  {
    id: "brahmanbaria",
    nameBn: "ব্রাহ্মণবাড়িয়া",
    nameEn: "Brahmanbaria",
    division: "Chittagong",
    isDhaka: false,
    thanas: ["ব্রাহ্মণবাড়িয়া সদর", "আশুগঞ্জ", "সরাইল", "কসবা", "আখাউড়া", "নবীনগর", "নাসিরনগর", "বাঞ্ছারামপুর", "বিজয়নগর"]
  },
  {
    id: "feni",
    nameBn: "ফেনী",
    nameEn: "Feni",
    division: "Chittagong",
    isDhaka: false,
    thanas: ["ফেনী সদর", "দাগনভূঞা", "সোনাগাজী", "ছাগলনাইয়া", "পরশুরাম", "ফুলগাজী"]
  },
  {
    id: "noakhali",
    nameBn: "নোয়াখালী",
    nameEn: "Noakhali",
    division: "Chittagong",
    isDhaka: false,
    thanas: ["নোয়াখালী সদর", "বেগমগঞ্জ", "চাটখিল", "কোম্পানীগঞ্জ", "হাতিয়া", "সেনবাগ", "সোনাইমুড়ী", "সুবর্ণচর", "কবিরহাট"]
  },
  {
    id: "chandpur",
    nameBn: "চাঁদপুর",
    nameEn: "Chandpur",
    division: "Chittagong",
    isDhaka: false,
    thanas: ["চাঁদপুর সদর", "হাজীগঞ্জ", "শাহরাস্তি", "মতলব উত্তর", "মতলব দক্ষিণ", "ফরিদগঞ্জ", "কচুয়া", "হাইমচর"]
  },
  {
    id: "lakshmipur",
    nameBn: "লক্ষ্মীপুর",
    nameEn: "Lakshmipur",
    division: "Chittagong",
    isDhaka: false,
    thanas: ["লক্ষ্মীপুর সদর", "রায়পুর", "রামগঞ্জ", "রামগতি", "কমলনগর"]
  },
  {
    id: "rangamati",
    nameBn: "রাঙ্গামাটি",
    nameEn: "Rangamati",
    division: "Chittagong",
    isDhaka: false,
    thanas: ["রাঙ্গামাটি সদর", "কাপ্তাই", "কাউখালী", "বাঘাইছড়ি", "বরকল", "লংগদু", "নানিয়ারচর", "রাজস্থলী", "জুরাইছড়ি", "বিলাইছড়ি"]
  },
  {
    id: "bandarban",
    nameBn: "বান্দরবান",
    nameEn: "Bandarban",
    division: "Chittagong",
    isDhaka: false,
    thanas: ["বান্দরবান সদর", "রুমা", "থানচি", "রোয়াংছড়ি", "লামা", "আলীকদম", "নাইক্ষ্যংছড়ি"]
  },
  {
    id: "khagrachhari",
    nameBn: "খাগড়াছড়ি",
    nameEn: "Khagrachhari",
    division: "Chittagong",
    isDhaka: false,
    thanas: ["খাগড়াছড়ি সদর", "দীঘিনালা", "পানছড়ি", "মহালছড়ি", "মাটিরাঙ্গা", "মানিকছড়ি", "রামগড়", "লক্ষ্মীছড়ি", "গুইমারা"]
  },

  // Rajshahi Division
  {
    id: "rajshahi",
    nameBn: "রাজশাহী",
    nameEn: "Rajshahi",
    division: "Rajshahi",
    isDhaka: false,
    thanas: ["বোয়ালিয়া", "রাজপাড়া", "মতিহার", "শাহ মখদুম", "পবা", "গোদাগাড়ী", "তানোর", "মোহনপুর", "বাগমারা", "দুর্গাপুর", "পুঠিয়া", "চারঘাট", "বাঘা"]
  },
  {
    id: "bogura",
    nameBn: "বগুড়া",
    nameEn: "Bogura",
    division: "Rajshahi",
    isDhaka: false,
    thanas: ["বগুড়া সদর", "শেরপুর", "শিবগঞ্জ", "ধুনট", "গাবতলী", "কাহালু", "নন্দীগ্রাম", "সারিয়াকান্দি", "সোনাতলা", "আদমদীঘি", "দুপচাঁচিয়া", "শাজাহানপুর"]
  },
  {
    id: "pabna",
    nameBn: "পাবনা",
    nameEn: "Pabna",
    division: "Rajshahi",
    isDhaka: false,
    thanas: ["পাবনা সদর", "ঈশ্বরদী", "সাঁথিয়া", "সুজানগর", "বেড়া", "চাটমোহর", "ফরিদপুর", "ভাঙ্গুড়া", "আটঘরিয়া"]
  },
  {
    id: "sirajganj",
    nameBn: "সিরাজগঞ্জ",
    nameEn: "Sirajganj",
    division: "Rajshahi",
    isDhaka: false,
    thanas: ["সিরাজগঞ্জ সদর", "শাহজাদপুর", "উল্লাপাড়া", "বেলকুচি", "রায়গঞ্জ", "তাড়াশ", "কামারখন্দ", "কাজীপুর", "চৌহালী"]
  },
  {
    id: "naogaon",
    nameBn: "নওগাঁ",
    nameEn: "Naogaon",
    division: "Rajshahi",
    isDhaka: false,
    thanas: ["নওগাঁ সদর", "মহাদেবপুর", "মান্দা", "পত্নীতলা", "ধামইরহাট", "নিয়ামতপুর", "রানীনগর", "আত্রাই", "বদলগাছী", "সাপাহার", "পোরশা"]
  },
  {
    id: "natore",
    nameBn: "নাটোর",
    nameEn: "Natore",
    division: "Rajshahi",
    isDhaka: false,
    thanas: ["নাটোর সদর", "সিংড়া", "বড়াইগ্রাম", "গুরুদাসপুর", "লালপুর", "বাগাতিপাড়া", "নলডাঙ্গা"]
  },
  {
    id: "chapainawabganj",
    nameBn: "চাঁপাইনবাবগঞ্জ",
    nameEn: "Chapainawabganj",
    division: "Rajshahi",
    isDhaka: false,
    thanas: ["চাঁপাইনবাবগঞ্জ সদর", "শিবগঞ্জ", "গোমস্তাপুর", "নাচোল", "ভোলাহাট"]
  },
  {
    id: "joypurhat",
    nameBn: "জয়পুরহাট",
    nameEn: "Joypurhat",
    division: "Rajshahi",
    isDhaka: false,
    thanas: ["জয়পুরহাট সদর", "পাঁচবিবি", "কালাই", "ক্ষেতলাল", "আক্কেলপুর"]
  },

  // Khulna Division
  {
    id: "khulna",
    nameBn: "খুলনা",
    nameEn: "Khulna",
    division: "Khulna",
    isDhaka: false,
    thanas: ["খুলনা সদর", "সোনাডাঙ্গা", "খালিশপুর", "দৌলতপুর", "খানজাহান আলী", "বটিয়াঘাটা", "দাকোপ", "ডুমুরিয়া", "কয়রা", "পাইকগাছা", "ফুলতলা", "রূপসা", "তেরখাদা", "দিঘলিয়া"]
  },
  {
    id: "jashore",
    nameBn: "যশোর",
    nameEn: "Jashore",
    division: "Khulna",
    isDhaka: false,
    thanas: ["যশোর সদর", "ঝিকরগাছা", "শার্শা", "অভয়নগর", "মনিরামপুর", "কেশবপুর", "বাঘারপাড়া", "চৌগাছা"]
  },
  {
    id: "kushtia",
    nameBn: "কুষ্টিয়া",
    nameEn: "Kushtia",
    division: "Khulna",
    isDhaka: false,
    thanas: ["কুষ্টিয়া সদর", "কুমারখালী", "মিরপুর", "ভেড়ামারা", "দৌলতপুর", "খোকসা"]
  },
  {
    id: "satkhira",
    nameBn: "সাতক্ষীরা",
    nameEn: "Satkhira",
    division: "Khulna",
    isDhaka: false,
    thanas: ["সাতক্ষীরা সদর", "কলারোয়া", "তালা", "কালীগঞ্জ", "শ্যামনগর", "আশাশুনি", "দেবহাটা"]
  },
  {
    id: "bagerhat",
    nameBn: "বাগেরহাট",
    nameEn: "Bagerhat",
    division: "Khulna",
    isDhaka: false,
    thanas: ["বাগেরহাট সদর", "মোংলা", "ফকিরহাট", "রামপাল", "কচুয়া", "মোল্লাহাট", "চিতলমারী", "মোরেলগঞ্জ", "শরণখোলা"]
  },
  {
    id: "jhenaidah",
    nameBn: "ঝিনাইদহ",
    nameEn: "Jhenaidah",
    division: "Khulna",
    isDhaka: false,
    thanas: ["ঝিনাইদহ সদর", "কালীগঞ্জ", "কোটচাঁদপুর", "মহেশপুর", "শৈলকুপা", "হরিণাকুণ্ডু"]
  },
  {
    id: "magura",
    nameBn: "মাগুরা",
    nameEn: "Magura",
    division: "Khulna",
    isDhaka: false,
    thanas: ["মাগুরা সদর", "শ্রীপুর", "মহম্মদপুর", "শালিখা"]
  },
  {
    id: "chuadanga",
    nameBn: "চুয়াডাঙ্গা",
    nameEn: "Chuadanga",
    division: "Khulna",
    isDhaka: false,
    thanas: ["চুয়াডাঙ্গা সদর", "আলমডাঙ্গা", "দামুড়হুদা", "জীবননগর"]
  },
  {
    id: "meherpur",
    nameBn: "মেহেরপুর",
    nameEn: "Meherpur",
    division: "Khulna",
    isDhaka: false,
    thanas: ["মেহেরপুর সদর", "গাংনী", "মুজিবনগর"]
  },
  {
    id: "narail",
    nameBn: "নড়াইল",
    nameEn: "Narail",
    division: "Khulna",
    isDhaka: false,
    thanas: ["নড়াইল সদর", "লোহাগড়া", "কালিয়া"]
  },

  // Barisal Division
  {
    id: "barishal",
    nameBn: "বরিশাল",
    nameEn: "Barishal",
    division: "Barishal",
    isDhaka: false,
    thanas: ["কোতোয়ালী", "বিমানবন্দর", "কাউনিয়া", "বাবুগঞ্জ", "উজিরপুর", "গৌরনদী", "আগৈলঝাড়া", "বাকেরগঞ্জ", "মুলাদী", "হিজলা", "বানারীপাড়া", "মেহেন্দীগঞ্জ"]
  },
  {
    id: "bhola",
    nameBn: "ভোলা",
    nameEn: "Bhola",
    division: "Barishal",
    isDhaka: false,
    thanas: ["ভোলা সদর", "দৌলতখান", "বোরহানউদ্দিন", "তজুমদ্দিন", "লালমোহন", "চরফ্যাশন", "মনপুরা"]
  },
  {
    id: "patuakhali",
    nameBn: "পটুয়াখালী",
    nameEn: "Patuakhali",
    division: "Barishal",
    isDhaka: false,
    thanas: ["পটুয়াখালী সদর", "বাউফল", "গলাচিপা", "দশমিনা", "কলাপাড়া", "মির্জাগঞ্জ", "দুমকি", "রাঙ্গাবালী"]
  },
  {
    id: "pirojpur",
    nameBn: "পিরোজপুর",
    nameEn: "Pirojpur",
    division: "Barishal",
    isDhaka: false,
    thanas: ["পিরোজপুর সদর", "নাজিরপুর", "নেছারাবাদ (স্বরূপকাঠি)", "মঠবাড়িয়া", "ভাণ্ডারিয়া", "কাউখালী", "ইন্দুরকানী"]
  },
  {
    id: "barguna",
    nameBn: "বরগুনা",
    nameEn: "Barguna",
    division: "Barishal",
    isDhaka: false,
    thanas: ["বরগুনা সদর", "আমতলী", "তালতলী", "পাথরঘাটা", "বেতাগী", "বামনা"]
  },
  {
    id: "jhalokati",
    nameBn: "ঝালকাঠি",
    nameEn: "Jhalokati",
    division: "Barishal",
    isDhaka: false,
    thanas: ["ঝালকাঠি সদর", "নলছিটি", "রাজাপুর", "কাঁঠালিয়া"]
  },

  // Rangpur Division
  {
    id: "rangpur",
    nameBn: "রংপুর",
    nameEn: "Rangpur",
    division: "Rangpur",
    isDhaka: false,
    thanas: ["কোতোয়ালী", "পরশুরাম", "তাজহাট", "মাহিগঞ্জ", "হাজীরহাট", "বদরগঞ্জ", "গঙ্গাচড়া", "কাউনিয়া", "পীরগাছা", "মিঠাপুকুর", "পীরগঞ্জ", "তারাগঞ্জ"]
  },
  {
    id: "dinajpur",
    nameBn: "দিনাজপুর",
    nameEn: "Dinajpur",
    division: "Rangpur",
    isDhaka: false,
    thanas: ["দিনাজপুর সদর", "বিরল", "বোচাগঞ্জ", "কাহারোল", "বীরগঞ্জ", "খানসামা", "চিরিরবন্দর", "পার্বতীপুর", "ফুলবাড়ী", "নবাবগঞ্জ", "বিরামপুর", "হাকিমপুর", "ঘোড়াঘাট"]
  },
  {
    id: "kurigram",
    nameBn: "কুড়িগ্রাম",
    nameEn: "Kurigram",
    division: "Rangpur",
    isDhaka: false,
    thanas: ["কুড়িগ্রাম সদর", "উলিপুর", "নাগেশ্বরী", "ভুরুঙ্গামারী", "রাজারহাট", "চিলমারী", "রৌমারী", "রাজীবপুর", "ফুলবাড়ী"]
  },
  {
    id: "gaibandha",
    nameBn: "গাইবান্ধা",
    nameEn: "Gaibandha",
    division: "Rangpur",
    isDhaka: false,
    thanas: ["গাইবান্ধা সদর", "গোবিন্দগঞ্জ", "সুন্দরগঞ্জ", "পলাশবাড়ী", "সাদুল্লাপুর", "সাঘাটা", "ফুলছড়ি"]
  },
  {
    id: "nilphamari",
    nameBn: "নীলফামারী",
    nameEn: "Nilphamari",
    division: "Rangpur",
    isDhaka: false,
    thanas: ["নীলফামারী সদর", "সৈয়দপুর", "ডোমার", "ডিমলা", "জলঢাকা", "কিশোরগঞ্জ"]
  },
  {
    id: "panchagarh",
    nameBn: "পঞ্চগড়",
    nameEn: "Panchagarh",
    division: "Rangpur",
    isDhaka: false,
    thanas: ["পঞ্চগড় সদর", "তেঁতুলিয়া", "বোদা", "আটোয়ারী", "দেবীগঞ্জ"]
  },
  {
    id: "thakurgaon",
    nameBn: "ঠাকুরগাঁও",
    nameEn: "Thakurgaon",
    division: "Rangpur",
    isDhaka: false,
    thanas: ["ঠাকুরগাঁও সদর", "পীরগঞ্জ", "বালিয়াডাঙ্গী", "রাণীশংকৈল", "হরিপুর"]
  },
  {
    id: "lalmonirhat",
    nameBn: "লালমনিরহাট",
    nameEn: "Lalmonirhat",
    division: "Rangpur",
    isDhaka: false,
    thanas: ["লালমনিরহাট সদর", "পাটগ্রাম", "হাতীবান্ধা", "কালীগঞ্জ", "আদিতমারী"]
  },

  // Mymensingh Division
  {
    id: "mymensingh",
    nameBn: "ময়মনসিংহ",
    nameEn: "Mymensingh",
    division: "Mymensingh",
    isDhaka: false,
    thanas: ["কোতোয়ালী", "মুক্তাগাছা", "ফুলবাড়ীয়া", "ত্রিশাল", "ভালুকা", "গফরগাঁও", "নান্দাইল", "ঈশ্বরগঞ্জ", "গৌরীপুর", "ফুলপুর", "হালুয়াঘাট", "ধোবাউড়া", "তারাকান্দা"]
  },
  {
    id: "jamalpur",
    nameBn: "জামালপুর",
    nameEn: "Jamalpur",
    division: "Mymensingh",
    isDhaka: false,
    thanas: ["জামালপুর সদর", "মেলান্দহ", "মাদারগঞ্জ", "ইসলামপুর", "দেওয়ানগঞ্জ", "বকশীগঞ্জ", "সরিষাবাড়ী"]
  },
  {
    id: "netrokona",
    nameBn: "নেত্রকোণা",
    nameEn: "Netrokona",
    division: "Mymensingh",
    isDhaka: false,
    thanas: ["নেত্রকোণা সদর", "কেন্দুয়া", "মদন", "মোহনগঞ্জ", "খালিয়াজুরী", "পূর্বধলা", "দুর্গাপুর", "কলমাকান্দা", "বারহাট্টা", "আটপাড়া"]
  },
  {
    id: "sherpur",
    nameBn: "শেরপুর",
    nameEn: "Sherpur",
    division: "Mymensingh",
    isDhaka: false,
    thanas: ["শেরপুর সদর", "নকলা", "নালিতাবাড়ী", "শ্রীবরদী", "ঝিনাইগাতী"]
  }
];

export function getDeliveryCharge(districtName: string): number {
  if (!districtName) return 130;
  const normalized = districtName.trim().toLowerCase();
  if (normalized === "ঢাকা" || normalized === "dhaka") {
    return 70;
  }
  return 130;
}

export function getThanasByDistrict(districtName: string): string[] {
  if (!districtName) return [];
  const found = BANGLADESH_DISTRICTS.find(
    (d) =>
      d.nameBn === districtName.trim() ||
      d.nameEn.toLowerCase() === districtName.trim().toLowerCase() ||
      d.id === districtName.trim().toLowerCase()
  );
  return found ? found.thanas : [];
}
