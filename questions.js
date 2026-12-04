export const QUESTIONS = [
    {
        "type": "math_sequence",
        "sequence": "2, 4, 5, 10, 11, 22, 23, 46, 47, X",
        "question": "guess the next number",
        "answer": "94"
    },
    {
        "type": "decode_message",
        "encoded_str": "1001101",
        "question": "decode this message",
        "answer": "0110010",
        "hint": "reverse"
    },
    {
        "type": "math_sequence",
        "sequence": "1, 2, 3, 5, 8, 13, 21, 34, 55, 89, X",
        "question": "guess the next number",
        "answer": "144",
        "hint": "last two numbers"
    },
    {
    "type": "crack_the_pin",
    "pin_clues": [
      {
        "num": "103",
        "clue": "One digit correct and well placed"
      },
      {
        "num": "943",
        "clue": "Nothing is correct"
      },
      {
        "num": "405",
        "clue": "Two digits correct and well placed"
      },
      {
        "num": "518",
        "clue": "Two digits correct but wrongly placed"
      }
    ],
    "question": "Find the exact 3-digit PIN.",
    "answer": "805"
    },
    {
        "type": "decode_message",
        "encoded_str": "meow meooooow meooow meoooooooow",
        "question": "guess the 4 digit code",
        "answer": "1538"
    },
    {
        "type": "crack_the_pin",
        "pin_clues": [
            {"num": "682" , "clue": "One digit correct and well placed"},
            {"num": "614" , "clue": "One digit correct but wrongly placed"},
            {"num": "206" , "clue": "Two digits correct but wrongly placed"},
            {"num": "738" , "clue": "Nothing is correct"},
            {"num": "780", "clue": "One digit correct but wrongly placed"}
        ],
        "question": "Find the exact 3-digit PIN.",
        "answer": "042"
    },
    {
        "type": "math_sequence",
        "sequence": "2, 3, 5, 7, 11, 13, 17, 19, 23, 29, 31, X",
        "question": "guess the next number",
        "answer": "37",
        "hint": "prime"
    },
    
    {
        "type": "decode_message",
        "encoded_str": "AFHFZNPQZ",
        "question": "guess the 3 digit code",
        "answer": "120",
        "hint": "sum"
    },

    {
        "type": "crack_the_pin",
        "pin_clues": [
      {
        "num": "802",
        "clue": "Nothing is correct"
      },
      {
        "num": "705",
        "clue": "One digit correct but wrongly placed"
      },
      {
        "num": "084",
        "clue": "One digit correct and well placed"
      },
      {
        "num": "845",
        "clue": "Two digits correct but wrongly placed"
      },
      {
        "num": "974",
        "clue": "Two digits correct: one well placed and one wrongly placed"
      }
    ],
        "question": "Find the exact 3-digit PIN.",
        "answer": "594"
    },
    

    {
        "type": "math_sequence",
        "sequence": "6, X, 21, 41, 81, 161, 321",
        "question": "Guess the missing number",
        "answer": "11",
        "hint": "-1"
    },
    {
        "type": "decode_message",
        "encoded_str": "....- ..--- ----. ...--",
        "question": "Decode the 4-digit PIN (Morse code).",
        "answer": "4293"
    },
    {
        "type": "crack_the_pin",
        "pin_clues": [
            {
                "num": "253",
                "clue": "All digits are incorrect"
            },
            {
                "num": "247",
                "clue": "Exactly one digit is correct and well placed, and exactly one is correct but wrongly placed"
            },
            {
                "num": "064",
                "clue": "Exactly two digits are correct, both wrongly placed"
            },
            {
                "num": "614",
                "clue": "Exactly two digits are correct, both wrongly placed"
            }
        ],
        "question": "Find the exact 3-digit PIN.",
        "answer": "746"
    },

]


