const QUESTIONS = [
  {
    "title": "Communicating objects and smart doors",
    "items": [
      {
        "id": "q1_1",
        "prompt": "A smart object can act without human intervention.",
        "options": [
          "True",
          "False"
        ],
        "type": "radio",
        "points": 1
      },
      {
        "id": "q1_2",
        "prompt": "The RFID module verifies the card ID against the record.",
        "options": [
          "True",
          "False"
        ],
        "type": "radio",
        "points": 1
      },
      {
        "id": "q1_3",
        "prompt": "An authorized card causes the servo to rotate 90 degrees.",
        "options": [
          "True",
          "False"
        ],
        "type": "radio",
        "points": 1
      },
      {
        "id": "q1_4",
        "prompt": "The phone application cannot turn off the buzzer.",
        "options": [
          "True",
          "False"
        ],
        "type": "radio",
        "points": 1
      }
    ]
  },
  {
    "title": "Technical structure \u2014 match each function",
    "items": [
      {
        "id": "q2_1",
        "prompt": "Measures physical data",
        "options": [
          "Sensors",
          "Actuators",
          "Micro-controller",
          "Power source",
          "Communication technology"
        ],
        "type": "select",
        "points": 1
      },
      {
        "id": "q2_2",
        "prompt": "Runs the software and makes decisions",
        "options": [
          "Sensors",
          "Actuators",
          "Micro-controller",
          "Power source",
          "Communication technology"
        ],
        "type": "select",
        "points": 1
      },
      {
        "id": "q2_3",
        "prompt": "Performs a task in the real world",
        "options": [
          "Sensors",
          "Actuators",
          "Micro-controller",
          "Power source",
          "Communication technology"
        ],
        "type": "select",
        "points": 1
      },
      {
        "id": "q2_4",
        "prompt": "Receives instructions and sends data",
        "options": [
          "Sensors",
          "Actuators",
          "Micro-controller",
          "Power source",
          "Communication technology"
        ],
        "type": "select",
        "points": 1
      }
    ]
  },
  {
    "title": "Identify the components in the pictures",
    "items": [
      {
        "id": "q3_1",
        "prompt": "Picture 1",
        "options": [
          "Ultrasonic distance sensor",
          "Servo motor",
          "Gas sensor",
          "LCD display",
          "Water pump",
          "Motion sensor (PIR)"
        ],
        "type": "image",
        "points": 1,
        "image": "assets/images/a.png"
      },
      {
        "id": "q3_2",
        "prompt": "Picture 2",
        "options": [
          "Ultrasonic distance sensor",
          "Servo motor",
          "Gas sensor",
          "LCD display",
          "Water pump",
          "Motion sensor (PIR)"
        ],
        "type": "image",
        "points": 1,
        "image": "assets/images/b.png"
      },
      {
        "id": "q3_3",
        "prompt": "Picture 3",
        "options": [
          "Ultrasonic distance sensor",
          "Servo motor",
          "Gas sensor",
          "LCD display",
          "Water pump",
          "Motion sensor (PIR)"
        ],
        "type": "image",
        "points": 1,
        "image": "assets/images/c.png"
      },
      {
        "id": "q3_4",
        "prompt": "Picture 4",
        "options": [
          "Ultrasonic distance sensor",
          "Servo motor",
          "Gas sensor",
          "LCD display",
          "Water pump",
          "Motion sensor (PIR)"
        ],
        "type": "image",
        "points": 1,
        "image": "assets/images/d.png"
      }
    ]
  },
  {
    "title": "Connected objects and the Internet of Things",
    "items": [
      {
        "id": "q4_1",
        "prompt": "Which connection makes a smart lamp a connected object?",
        "options": [
          "Direct Bluetooth only",
          "Internet connection"
        ],
        "type": "radio",
        "points": 1
      },
      {
        "id": "q4_2",
        "prompt": "Select ALL benefits of IoT.",
        "options": [
          "Saves time and effort",
          "Raises privacy issues",
          "Improves security",
          "May depend too much on the Internet"
        ],
        "type": "multi",
        "points": 1
      },
      {
        "id": "q4_3",
        "prompt": "Which application monitors soil, water and crop growth?",
        "options": [
          "Smart transport",
          "Smart farming",
          "Smart industry"
        ],
        "type": "radio",
        "points": 1
      },
      {
        "id": "q4_4",
        "prompt": "Which is a drawback of IoT?",
        "options": [
          "Reduces resource waste",
          "Improves security",
          "Privacy and identity issues"
        ],
        "type": "radio",
        "points": 1
      }
    ]
  },
  {
    "title": "Development boards and MakeCode",
    "items": [
      {
        "id": "q5_1",
        "prompt": "Which board has built-in sensors and actuators?",
        "options": [
          "Arduino Uno R3",
          "BBC micro:bit V2"
        ],
        "type": "select",
        "points": 1
      },
      {
        "id": "q5_2",
        "prompt": "Which programming environment is used for micro:bit in class?",
        "options": [
          "Arduino IDE",
          "MakeCode"
        ],
        "type": "select",
        "points": 1
      },
      {
        "id": "q5_3",
        "prompt": "Which programming method is used in class?",
        "options": [
          "Python text code",
          "Blocks"
        ],
        "type": "select",
        "points": 1
      },
      {
        "id": "q5_4",
        "prompt": "Put these steps in the correct order.",
        "options": [
          "The smart object acts",
          "Send the program to the micro:bit",
          "Write the program in MakeCode",
          "The micro-controller runs the instructions"
        ],
        "type": "order",
        "points": 1
      }
    ]
  }
];
