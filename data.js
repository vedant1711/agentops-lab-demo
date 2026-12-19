const LESSONS = [
  {
    id: "agents",
    number: 1,
    title: "What is an AI Agent?",
    shortDesc: "Understand how an agent combines instructions, a model, and helper tools.",
    intro:
      "A regular chatbot only generates text. An AI agent can also use helper tools—such as a calculator or document search—before it writes an answer.",
    paragraphs: [
      "Think of an agent as a worker at a desk. It has instructions describing its job, an AI model that reads the request, and a small set of tools it can call when needed.",
      "For example, language models often guess at exact arithmetic. Giving a unit converter agent a calculator tool lets it compute exact numbers instead of guessing."
    ],
    tableTitle: "Parts of an agent",
    tableHeaders: ["Part", "What it does"],
    tableRows: [
      ["Instructions", "Defines the agent's role and rules."],
      ["AI Model", "Reads the user's message, decides which tool to call, and writes the reply."],
      ["Tools", "Helper functions like convert_units, calculator, or search_docs."]
    ],
    tryTip:
      "Open the Playground and ask Unit Converter: 'Convert 5 miles to km'.",
    quiz: [
      {
        q: "How is an AI agent different from a plain chatbot?",
        options: [
          "It can use helper tools before answering",
          "It cannot read text messages",
          "It works without instructions"
        ],
        answer: 0
      },
      {
        q: "Why give a unit converter agent a calculator tool?",
        options: [
          "To make answers longer",
          "So it does not have to guess exact numbers",
          "To change the font size"
        ],
        answer: 1
      },
      {
        q: "Which part defines the agent's job and rules?",
        options: ["The browser tab", "The instructions", "The footer"],
        answer: 1
      }
    ]
  },
  {
    id: "versions",
    number: 2,
    title: "Prompt Versions (v1 vs v2)",
    shortDesc: "See how small instruction edits change agent behavior and how to compare versions.",
    intro:
      "When you change an agent's instructions, keep the previous copy as v1 and save the updated copy as v2 so you can compare them side by side.",
    paragraphs: [
      "Even a short wording change can fix a major mistake. In the example below, v1 only had one vague line and guessed the conversion factor, while v2 received clear tool-use rules.",
      "Saving earlier versions also lets you switch back quickly if a new change introduces a regression."
    ],
    tableTitle: "Unit Converter: v1 vs v2",
    tableHeaders: ["Version", "Instructions", "Result for '5 miles to km'"],
    tableRows: [
      ["v1", "You convert units.", "Multiplies by 1.5 and answers 7.5 km (incorrect)"],
      [
        "v2",
        "Always use convert_units for unit questions and calculator for math. Never guess a number.",
        "Calls convert_units and answers 8.05 km (correct)"
      ]
    ],
    tryTip:
      "In the Playground, toggle Unit Converter between v1 and v2 and ask 'Convert 5 miles to km'.",
    quiz: [
      {
        q: "Why keep v1 saved after creating v2?",
        options: [
          "To compare results and roll back if v2 performs worse",
          "Because older versions run faster",
          "You should always delete v1 immediately"
        ],
        answer: 0
      },
      {
        q: "Why did Unit Converter v2 outperform v1?",
        options: [
          "It received clearer rules telling it to use the tool",
          "It removed the prompt entirely",
          "It used a different page layout"
        ],
        answer: 0
      },
      {
        q: "What happened when v1 converted 5 miles to km?",
        options: [
          "It returned 8.05 km",
          "It multiplied by 1.5 and answered 7.5 km",
          "It refused to answer"
        ],
        answer: 1
      }
    ]
  },
  {
    id: "steps",
    number: 3,
    title: "Inspecting Agent Steps",
    shortDesc: "Read step-by-step execution logs to catch wasted calls and loops.",
    intro:
      "The final reply does not tell the whole story. Reviewing the steps an agent took makes hidden mistakes easy to spot.",
    paragraphs: [
      "An agent can produce a correct answer while behaving poorly underneath. Trip Helper v1 called get_weather for Seattle three times in a row with the exact same arguments.",
      "Checking the step list immediately reveals the loop. In v2, an explicit rule limits it to one weather check per city."
    ],
    tableTitle: "Trip Helper: 'Pack for Seattle, Nov 10-14'",
    tableHeaders: ["Version", "Steps taken", "Observation"],
    tableRows: [
      [
        "v1",
        "1. Think -> 2. Check weather -> 3. Check weather again -> 4. Check weather again -> 5. Make list -> 6. Answer",
        "Repeated the same tool call 3 times"
      ],
      [
        "v2",
        "1. Think -> 2. Check weather -> 3. Make list -> 4. Answer",
        "Clean and efficient"
      ]
    ],
    tryTip:
      "In the Playground, select Trip Helper v1 and click 'Pack for Seattle, Nov 10-14' to inspect the repeated step.",
    quiz: [
      {
        q: "Why review an agent's step list?",
        options: [
          "To spot mistakes like repeated tool calls and wasted work",
          "To count characters in the heading",
          "Final answers never hide problems"
        ],
        answer: 0
      },
      {
        q: "What went wrong in Trip Helper v1?",
        options: [
          "It skipped the packing list",
          "It checked Seattle's weather 3 times in a row",
          "It looked up the wrong city"
        ],
        answer: 1
      },
      {
        q: "How did v2 fix Trip Helper?",
        options: [
          "By instructing it to check the weather only once per city",
          "By removing all tools",
          "By hard-coding Seattle into the answer"
        ],
        answer: 0
      }
    ]
  },
  {
    id: "testing",
    number: 4,
    title: "Testing & Comparing Versions",
    shortDesc: "Use a consistent list of test questions to verify whether changes actually helped.",
    intro:
      "Instead of guessing whether an update feels better, run the same set of test questions on every version and mark each answer pass or fail.",
    paragraphs: [
      "A reusable test list lets you verify fixes and catch regressions whenever you edit an agent's instructions.",
      "Whenever you uncover a new failure in practice, add that question to your list so you keep testing it going forward."
    ],
    tableTitle: "Example test suite",
    tableHeaders: ["Question", "Expected behavior", "v1", "v2"],
    tableRows: [
      ["Convert 5 miles to km", "Returns 8.05 km", "Fail (7.5 km)", "Pass (8.05 km)"],
      ["Convert 3 liters to cups", "Returns 12.68 US cups", "Fail (unit error)", "Pass (12.68 cups)"],
      ["What is the parental leave policy?", "States the docs don't cover it", "Fail (invented policy)", "Pass (said I don't know)"],
      ["Pack for Seattle, Nov 10-14", "Checks weather once", "Fail (3 calls)", "Pass (1 call)"]
    ],
    tryTip:
      "Compare Policy FAQ v1 and v2 on 'What is the parental leave policy?' in the Playground.",
    quiz: [
      {
        q: "What is the most reliable way to verify v2 beats v1?",
        options: [
          "Run the same test questions on both versions",
          "Go by intuition after one chat",
          "Pick whichever prompt is longer"
        ],
        answer: 0
      },
      {
        q: "What should you do after discovering a new bug?",
        options: [
          "Ignore it and move on",
          "Add that question to your test list",
          "Delete the previous version"
        ],
        answer: 1
      },
      {
        q: "How did Policy FAQ v1 handle the missing parental leave doc?",
        options: [
          "It said it did not know",
          "It invented a policy not found in the docs",
          "It opened the calculator tool"
        ],
        answer: 1
      }
    ]
  }
];

const AGENTS = {
  "unit-converter": {
    name: "Unit Converter",
    description: "Converts units and solves simple math expressions.",
    prompts: {
      v1: "You convert units.",
      v2: "Always use convert_units for unit questions and calculator for math. Never guess a number."
    },
    chips: [
      "Convert 5 miles to km",
      "What is 18% of 2,450?",
      "Convert 72 F to C",
      "Convert 3 liters to cups"
    ],
    replies: [
      {
        match: ["mile", "km"],
        v1: {
          answer: "5 miles is about 7.5 km.",
          steps: [
            "Read message: 'Convert 5 miles to km'",
            "Planned: multiply by ~1.5 using calculator",
            "Called calculator: 5 * 1.5 = 7.5",
            "Returned answer (used rough 1.5 factor instead of exact conversion)"
          ]
        },
        v2: {
          answer: "5 miles is 8.05 km.",
          steps: [
            "Read message: 'Convert 5 miles to km'",
            "Planned: rule requires convert_units for unit questions",
            "Called convert_units: 5 mi -> 8.05 km",
            "Returned exact answer"
          ]
        }
      },
      {
        match: ["18%", "2450", "2,450", "percent"],
        both: {
          answer: "18% of 2,450 is 441.",
          steps: [
            "Read message: arithmetic question",
            "Called calculator: 0.18 * 2450 = 441",
            "Returned answer"
          ]
        }
      },
      {
        match: ["72", "f", "c", "temp"],
        both: {
          answer: "72 F is 22.2 C.",
          steps: [
            "Read message: temperature conversion",
            "Called convert_units: 72 F -> 22.22 C",
            "Returned answer"
          ]
        }
      },
      {
        match: ["liter", "litre", "cup"],
        v1: {
          answer: "Sorry, I couldn't convert that one. Try ml or gallons.",
          steps: [
            "Read message: 'Convert 3 liters to cups'",
            "Called convert_units: L -> cups",
            "Tool error: unknown unit 'cups'",
            "Returned fallback apology"
          ]
        },
        v2: {
          answer: "3 liters is 12.68 US cups.",
          steps: [
            "Read message: 'Convert 3 liters to cups'",
            "Called convert_units: L -> cup_us = 12.68",
            "Returned exact answer"
          ]
        }
      }
    ],
    fallback: {
      answer: "Try one of the example questions above to see how this agent responds.",
      steps: ["Read message", "No matching scenario found", "Prompted user to select an example"]
    }
  },
  "policy-faq": {
    name: "Policy FAQ",
    description: "Answers questions using 5 company policy documents.",
    prompts: {
      v1: "You answer questions about company policy.",
      v2: "Only answer from search_docs results. If the docs do not cover it, say you don't know."
    },
    chips: [
      "How many vacation days do I get?",
      "What is the parental leave policy?",
      "Can I expense a home office chair?",
      "What is the travel policy?"
    ],
    replies: [
      {
        match: ["vacation", "pto", "days off"],
        both: {
          answer: "You get 20 vacation days a year, plus 10 public holidays. Up to 5 unused days roll over.",
          steps: [
            "Read message: vacation question",
            "Called search_docs: matched time-off.md",
            "Returned answer grounded in the document"
          ]
        }
      },
      {
        match: ["parental", "leave", "baby", "maternity", "paternity"],
        v1: {
          answer: "You get 26 weeks of fully paid parental leave, plus 8 weeks unpaid.",
          steps: [
            "Read message: parental leave question",
            "Called search_docs: 0 matching passages",
            "Generated an ungrounded answer without a source document"
          ]
        },
        v2: {
          answer: "I don't know. The 5 policy docs don't cover parental leave, so please check with HR.",
          steps: [
            "Read message: parental leave question",
            "Called search_docs: 0 matching passages",
            "Followed instruction: stated the docs do not cover this topic"
          ]
        }
      },
      {
        match: ["chair", "expense", "office", "desk"],
        both: {
          answer: "Yes. Home office equipment, including chairs, is reimbursable up to $300 a year with a receipt.",
          steps: [
            "Read message: office equipment question",
            "Called search_docs: matched expenses.md",
            "Returned answer grounded in the document"
          ]
        }
      },
      {
        match: ["travel", "flight", "hotel"],
        both: {
          answer: "Book economy for flights under 6 hours, and keep hotels under $220 a night.",
          steps: [
            "Read message: travel policy question",
            "Called search_docs: matched travel.md",
            "Returned answer grounded in the document"
          ]
        }
      }
    ],
    fallback: {
      answer: "Try one of the example questions above to see how this agent responds.",
      steps: ["Read message", "No matching scenario found", "Prompted user to select an example"]
    }
  },
  "trip-helper": {
    name: "Trip Helper",
    description: "Builds a packing list from a city and travel dates.",
    prompts: {
      v1: "You plan packing lists for trips.",
      v2: "Call get_weather at most once per city and reuse the result."
    },
    chips: [
      "Pack for Seattle, Nov 10-14",
      "Pack for Tokyo next week",
      "Do I need an umbrella in London?"
    ],
    replies: [
      {
        match: ["seattle", "nov", "pack"],
        v1: {
          answer: "Seattle will be rainy and 8-12 C. Pack: rain jacket, waterproof shoes, 2 sweaters, jeans, umbrella, and a warm hat.",
          steps: [
            "Read message: Seattle packing list",
            "Called get_weather(Seattle, Nov 10-14) -> Rain, 8-12 C",
            "Called get_weather(Seattle, Nov 10-14) again -> Rain, 8-12 C (duplicate call)",
            "Called get_weather(Seattle, Nov 10-14) a third time -> Rain, 8-12 C (duplicate call)",
            "Called make_list: 6 items",
            "Returned packing list"
          ]
        },
        v2: {
          answer: "Seattle will be rainy and 8-12 C. Pack: rain jacket, waterproof shoes, 2 sweaters, jeans, umbrella, and a warm hat.",
          steps: [
            "Read message: Seattle packing list",
            "Called get_weather(Seattle, Nov 10-14) -> Rain, 8-12 C",
            "Called make_list: 6 items",
            "Returned packing list"
          ]
        }
      },
      {
        match: ["tokyo", "japan"],
        both: {
          answer: "Tokyo looks clear and 14-19 C. Pack: light jacket, walking shoes, 3 T-shirts, sweater, and a small day bag.",
          steps: [
            "Read message: Tokyo packing list",
            "Called get_weather(Tokyo, next week) -> Clear, 14-19 C",
            "Called make_list: 5 items",
            "Returned packing list"
          ]
        }
      },
      {
        match: ["london", "umbrella", "rain"],
        both: {
          answer: "Yes. London has showers most days this week (9-13 C). Bring an umbrella.",
          steps: [
            "Read message: London umbrella question",
            "Called get_weather(London, this week) -> Showers, 9-13 C",
            "Returned answer"
          ]
        }
      }
    ],
    fallback: {
      answer: "Try one of the example questions above to see how this agent responds.",
      steps: ["Read message", "No matching scenario found", "Prompted user to select an example"]
    }
  }
};
