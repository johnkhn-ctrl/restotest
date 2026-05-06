export const menu = {
  "restaurant": {
    "name": {
      "en": "Lumière Bistro",
      "ar": "لوميار بيسترو"
    },
    "tagline": {
      "en": "Fresh plates, smooth ordering, and a premium table-side experience.",
      "ar": "أطباق طازجة، طلب سلس، وتجربة راقية على الطاولة."
    },
    "currency": "USD",
    "serviceFee": 0,
    "taxRate": 0.11
  },
  "categories": [
    {
      "id": "popular",
      "name": {
        "en": "Popular",
        "ar": "الأكثر طلباً"
      },
      "icon": "★"
    },
    {
      "id": "starters",
      "name": {
        "en": "Starters",
        "ar": "المقبلات"
      },
      "icon": "🥗"
    },
    {
      "id": "mains",
      "name": {
        "en": "Mains",
        "ar": "الأطباق الرئيسية"
      },
      "icon": "🍽️"
    },
    {
      "id": "desserts",
      "name": {
        "en": "Desserts",
        "ar": "الحلويات"
      },
      "icon": "🍰"
    },
    {
      "id": "drinks",
      "name": {
        "en": "Drinks",
        "ar": "المشروبات"
      },
      "icon": "🍹"
    }
  ],
  "items": [
    {
      "id": "truffle-burrata",
      "category": "popular",
      "featured": true,
      "name": {
        "en": "Truffle Burrata",
        "ar": "بوراتا بالكمأة"
      },
      "description": {
        "en": "Creamy burrata with cherry tomatoes, basil oil, toasted sourdough, and black truffle glaze.",
        "ar": "بوراتا كريمية مع طماطم كرزية وزيت الريحان وخبز ساوردو محمص ولمسة كمأة سوداء."
      },
      "price": 13.5,
      "prepTime": "10 min",
      "badges": {
        "en": [
          "Chef pick",
          "Vegetarian"
        ],
        "ar": [
          "اختيار الشيف",
          "نباتي"
        ]
      },
      "image": "/assets/truffle-burrata.svg",
      "options": [
        {
          "id": "bread",
          "type": "single",
          "required": true,
          "name": {
            "en": "Bread",
            "ar": "الخبز"
          },
          "choices": [
            {
              "id": "sourdough",
              "name": {
                "en": "Sourdough",
                "ar": "ساوردو"
              },
              "price": 0
            },
            {
              "id": "gluten-free",
              "name": {
                "en": "Gluten-free",
                "ar": "خالٍ من الغلوتين"
              },
              "price": 1.5
            }
          ]
        },
        {
          "id": "extras",
          "type": "multi",
          "name": {
            "en": "Extras",
            "ar": "إضافات"
          },
          "choices": [
            {
              "id": "extra-truffle",
              "name": {
                "en": "Extra truffle glaze",
                "ar": "إضافة صوص الكمأة"
              },
              "price": 2
            },
            {
              "id": "rocket",
              "name": {
                "en": "Rocket leaves",
                "ar": "جرجير"
              },
              "price": 1
            }
          ]
        }
      ]
    },
    {
      "id": "crispy-calamari",
      "category": "starters",
      "name": {
        "en": "Crispy Calamari",
        "ar": "كالاماري مقرمش"
      },
      "description": {
        "en": "Golden calamari rings with citrus aioli and fresh lemon.",
        "ar": "حلقات كالاماري ذهبية مع أيولي الحمضيات وليمون طازج."
      },
      "price": 11,
      "prepTime": "12 min",
      "badges": {
        "en": [
          "Seafood"
        ],
        "ar": [
          "مأكولات بحرية"
        ]
      },
      "image": "/assets/crispy-calamari.svg",
      "options": [
        {
          "id": "sauce",
          "type": "single",
          "required": true,
          "name": {
            "en": "Sauce",
            "ar": "الصوص"
          },
          "choices": [
            {
              "id": "citrus-aioli",
              "name": {
                "en": "Citrus aioli",
                "ar": "أيولي الحمضيات"
              },
              "price": 0
            },
            {
              "id": "spicy-mayo",
              "name": {
                "en": "Spicy mayo",
                "ar": "مايونيز حار"
              },
              "price": 0
            },
            {
              "id": "tartar",
              "name": {
                "en": "Tartar",
                "ar": "تارتار"
              },
              "price": 0
            }
          ]
        }
      ]
    },
    {
      "id": "garden-halloumi",
      "category": "starters",
      "name": {
        "en": "Garden Halloumi Salad",
        "ar": "سلطة حلوم خضراء"
      },
      "description": {
        "en": "Grilled halloumi, mixed greens, cucumber, pomegranate, mint, and lemon dressing.",
        "ar": "حلوم مشوي مع خضار مشكلة وخيار ورمان ونعناع وصلصة الليمون."
      },
      "price": 10.5,
      "prepTime": "9 min",
      "badges": {
        "en": [
          "Vegetarian",
          "Fresh"
        ],
        "ar": [
          "نباتي",
          "طازج"
        ]
      },
      "image": "/assets/garden-halloumi.svg",
      "options": [
        {
          "id": "protein",
          "type": "multi",
          "name": {
            "en": "Add protein",
            "ar": "إضافة بروتين"
          },
          "choices": [
            {
              "id": "chicken",
              "name": {
                "en": "Grilled chicken",
                "ar": "دجاج مشوي"
              },
              "price": 4
            },
            {
              "id": "shrimp",
              "name": {
                "en": "Grilled shrimp",
                "ar": "روبيان مشوي"
              },
              "price": 5
            }
          ]
        }
      ]
    },
    {
      "id": "smoked-ribeye",
      "category": "popular",
      "featured": true,
      "name": {
        "en": "Smoked Ribeye",
        "ar": "ريب آي مدخن"
      },
      "description": {
        "en": "Char-grilled ribeye with smoked butter, rosemary potatoes, and seasonal vegetables.",
        "ar": "ريب آي مشوي على الفحم مع زبدة مدخنة وبطاطا بالروزماري وخضار موسمية."
      },
      "price": 28,
      "prepTime": "22 min",
      "badges": {
        "en": [
          "Premium",
          "Best seller"
        ],
        "ar": [
          "فاخر",
          "الأكثر مبيعاً"
        ]
      },
      "image": "/assets/smoked-ribeye.svg",
      "options": [
        {
          "id": "temperature",
          "type": "single",
          "required": true,
          "name": {
            "en": "Cooking temperature",
            "ar": "درجة الاستواء"
          },
          "choices": [
            {
              "id": "medium-rare",
              "name": {
                "en": "Medium rare",
                "ar": "متوسط ناقص"
              },
              "price": 0
            },
            {
              "id": "medium",
              "name": {
                "en": "Medium",
                "ar": "متوسط"
              },
              "price": 0
            },
            {
              "id": "well-done",
              "name": {
                "en": "Well done",
                "ar": "مستوي جيداً"
              },
              "price": 0
            }
          ]
        },
        {
          "id": "side",
          "type": "single",
          "required": true,
          "name": {
            "en": "Side",
            "ar": "طبق جانبي"
          },
          "choices": [
            {
              "id": "potatoes",
              "name": {
                "en": "Rosemary potatoes",
                "ar": "بطاطا بالروزماري"
              },
              "price": 0
            },
            {
              "id": "fries",
              "name": {
                "en": "Truffle fries",
                "ar": "بطاطا بالكمأة"
              },
              "price": 3
            },
            {
              "id": "salad",
              "name": {
                "en": "Green salad",
                "ar": "سلطة خضراء"
              },
              "price": 0
            }
          ]
        }
      ]
    },
    {
      "id": "lemon-herb-salmon",
      "category": "mains",
      "name": {
        "en": "Lemon Herb Salmon",
        "ar": "سلمون بالليمون والأعشاب"
      },
      "description": {
        "en": "Seared salmon with lemon herb sauce, asparagus, and wild rice.",
        "ar": "سلمون محمر مع صلصة الليمون والأعشاب وهليون وأرز بري."
      },
      "price": 22,
      "prepTime": "18 min",
      "badges": {
        "en": [
          "Light",
          "Seafood"
        ],
        "ar": [
          "خفيف",
          "مأكولات بحرية"
        ]
      },
      "image": "/assets/lemon-herb-salmon.svg",
      "options": [
        {
          "id": "side",
          "type": "single",
          "required": true,
          "name": {
            "en": "Side",
            "ar": "طبق جانبي"
          },
          "choices": [
            {
              "id": "wild-rice",
              "name": {
                "en": "Wild rice",
                "ar": "أرز بري"
              },
              "price": 0
            },
            {
              "id": "mashed-potato",
              "name": {
                "en": "Mashed potato",
                "ar": "بطاطا مهروسة"
              },
              "price": 0
            },
            {
              "id": "steamed-veg",
              "name": {
                "en": "Steamed vegetables",
                "ar": "خضار مطهوة على البخار"
              },
              "price": 0
            }
          ]
        }
      ]
    },
    {
      "id": "wild-mushroom-risotto",
      "category": "mains",
      "name": {
        "en": "Wild Mushroom Risotto",
        "ar": "ريزوتو فطر بري"
      },
      "description": {
        "en": "Arborio rice, wild mushrooms, parmesan, thyme, and white truffle oil.",
        "ar": "أرز أربوريو مع فطر بري وبارميزان وزعتر وزيت كمأة بيضاء."
      },
      "price": 17,
      "prepTime": "20 min",
      "badges": {
        "en": [
          "Vegetarian",
          "Comfort"
        ],
        "ar": [
          "نباتي",
          "دافئ"
        ]
      },
      "image": "/assets/wild-mushroom-risotto.svg",
      "options": [
        {
          "id": "cheese",
          "type": "single",
          "required": true,
          "name": {
            "en": "Cheese",
            "ar": "الجبنة"
          },
          "choices": [
            {
              "id": "parmesan",
              "name": {
                "en": "Parmesan",
                "ar": "بارميزان"
              },
              "price": 0
            },
            {
              "id": "no-cheese",
              "name": {
                "en": "No cheese",
                "ar": "بدون جبنة"
              },
              "price": 0
            }
          ]
        },
        {
          "id": "extras",
          "type": "multi",
          "name": {
            "en": "Extras",
            "ar": "إضافات"
          },
          "choices": [
            {
              "id": "extra-mushrooms",
              "name": {
                "en": "Extra mushrooms",
                "ar": "فطر إضافي"
              },
              "price": 2.5
            },
            {
              "id": "chicken",
              "name": {
                "en": "Grilled chicken",
                "ar": "دجاج مشوي"
              },
              "price": 4
            }
          ]
        }
      ]
    },
    {
      "id": "signature-burger",
      "category": "popular",
      "featured": true,
      "name": {
        "en": "Signature Burger",
        "ar": "برغر خاص"
      },
      "description": {
        "en": "Double beef patty, cheddar, caramelized onions, house sauce, pickles, and fries.",
        "ar": "قطعتا لحم بقري مع شيدر وبصل مكرمل وصوص خاص ومخلل وبطاطا."
      },
      "price": 15.5,
      "prepTime": "15 min",
      "badges": {
        "en": [
          "Best seller"
        ],
        "ar": [
          "الأكثر مبيعاً"
        ]
      },
      "image": "/assets/signature-burger.svg",
      "options": [
        {
          "id": "doneness",
          "type": "single",
          "required": true,
          "name": {
            "en": "Patty cooking",
            "ar": "استواء اللحم"
          },
          "choices": [
            {
              "id": "medium",
              "name": {
                "en": "Medium",
                "ar": "متوسط"
              },
              "price": 0
            },
            {
              "id": "well-done",
              "name": {
                "en": "Well done",
                "ar": "مستوي جيداً"
              },
              "price": 0
            }
          ]
        },
        {
          "id": "extras",
          "type": "multi",
          "name": {
            "en": "Extras",
            "ar": "إضافات"
          },
          "choices": [
            {
              "id": "bacon",
              "name": {
                "en": "Turkey bacon",
                "ar": "بيكون حبش"
              },
              "price": 2
            },
            {
              "id": "extra-cheese",
              "name": {
                "en": "Extra cheese",
                "ar": "جبنة إضافية"
              },
              "price": 1.5
            },
            {
              "id": "jalapeno",
              "name": {
                "en": "Jalapeño",
                "ar": "هالابينو"
              },
              "price": 1
            }
          ]
        }
      ]
    },
    {
      "id": "molten-chocolate",
      "category": "desserts",
      "name": {
        "en": "Molten Chocolate Cake",
        "ar": "كيك شوكولاتة سائل"
      },
      "description": {
        "en": "Warm chocolate cake with molten center, vanilla ice cream, and cocoa crumble.",
        "ar": "كيك شوكولاتة دافئ بقلب سائل مع آيس كريم فانيلا وفتات كاكاو."
      },
      "price": 8.5,
      "prepTime": "11 min",
      "badges": {
        "en": [
          "Warm",
          "Sweet"
        ],
        "ar": [
          "دافئ",
          "حلو"
        ]
      },
      "image": "/assets/molten-chocolate.svg",
      "options": [
        {
          "id": "icecream",
          "type": "single",
          "required": true,
          "name": {
            "en": "Ice cream",
            "ar": "الآيس كريم"
          },
          "choices": [
            {
              "id": "vanilla",
              "name": {
                "en": "Vanilla",
                "ar": "فانيلا"
              },
              "price": 0
            },
            {
              "id": "pistachio",
              "name": {
                "en": "Pistachio",
                "ar": "فستق"
              },
              "price": 1
            },
            {
              "id": "none",
              "name": {
                "en": "No ice cream",
                "ar": "بدون آيس كريم"
              },
              "price": 0
            }
          ]
        }
      ]
    },
    {
      "id": "rose-pistachio-cheesecake",
      "category": "desserts",
      "name": {
        "en": "Rose Pistachio Cheesecake",
        "ar": "تشيز كيك الورد والفستق"
      },
      "description": {
        "en": "Creamy cheesecake with rose syrup, pistachio crumble, and berry coulis.",
        "ar": "تشيز كيك كريمي مع شراب الورد وفتات الفستق وصوص التوت."
      },
      "price": 7.5,
      "prepTime": "6 min",
      "badges": {
        "en": [
          "House made"
        ],
        "ar": [
          "محضر منزلياً"
        ]
      },
      "image": "/assets/rose-pistachio-cheesecake.svg",
      "options": []
    },
    {
      "id": "mint-lemonade",
      "category": "drinks",
      "name": {
        "en": "Fresh Mint Lemonade",
        "ar": "ليموناضة بالنعناع"
      },
      "description": {
        "en": "Fresh lemon, mint, crushed ice, and a touch of cane sugar.",
        "ar": "ليمون طازج ونعناع وثلج مجروش ولمسة من سكر القصب."
      },
      "price": 5,
      "prepTime": "5 min",
      "badges": {
        "en": [
          "Refreshing"
        ],
        "ar": [
          "منعش"
        ]
      },
      "image": "/assets/mint-lemonade.svg",
      "options": [
        {
          "id": "sweetness",
          "type": "single",
          "required": true,
          "name": {
            "en": "Sweetness",
            "ar": "درجة الحلاوة"
          },
          "choices": [
            {
              "id": "normal",
              "name": {
                "en": "Normal",
                "ar": "عادي"
              },
              "price": 0
            },
            {
              "id": "less",
              "name": {
                "en": "Less sugar",
                "ar": "سكر أقل"
              },
              "price": 0
            },
            {
              "id": "no-sugar",
              "name": {
                "en": "No sugar",
                "ar": "بدون سكر"
              },
              "price": 0
            }
          ]
        }
      ]
    },
    {
      "id": "iced-spanish-latte",
      "category": "drinks",
      "name": {
        "en": "Iced Spanish Latte",
        "ar": "سبانيش لاتيه مثلج"
      },
      "description": {
        "en": "Double espresso, chilled milk, condensed milk, and ice.",
        "ar": "إسبريسو مزدوج مع حليب بارد وحليب مكثف وثلج."
      },
      "price": 6.5,
      "prepTime": "6 min",
      "badges": {
        "en": [
          "Coffee"
        ],
        "ar": [
          "قهوة"
        ]
      },
      "image": "/assets/iced-spanish-latte.svg",
      "options": [
        {
          "id": "milk",
          "type": "single",
          "required": true,
          "name": {
            "en": "Milk",
            "ar": "الحليب"
          },
          "choices": [
            {
              "id": "regular",
              "name": {
                "en": "Regular",
                "ar": "عادي"
              },
              "price": 0
            },
            {
              "id": "oat",
              "name": {
                "en": "Oat",
                "ar": "شوفان"
              },
              "price": 1
            },
            {
              "id": "almond",
              "name": {
                "en": "Almond",
                "ar": "لوز"
              },
              "price": 1
            }
          ]
        },
        {
          "id": "coffee",
          "type": "single",
          "required": true,
          "name": {
            "en": "Coffee strength",
            "ar": "قوة القهوة"
          },
          "choices": [
            {
              "id": "single",
              "name": {
                "en": "Single shot",
                "ar": "شوت واحد"
              },
              "price": -0.5
            },
            {
              "id": "double",
              "name": {
                "en": "Double shot",
                "ar": "شوت مزدوج"
              },
              "price": 0
            }
          ]
        }
      ]
    }
  ]
};

export default menu;
