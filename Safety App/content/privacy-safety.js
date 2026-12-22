/* GENERATED FILE -- do not hand-edit. Edit js/data.js, then run:
     node tools/build-content.js */
(function(){
  TOPIC_CONTENT['privacy-safety'] = {
  "en": {
    "title": "Privacy",
    "tagline": "Understanding personal privacy — your body, your space, your information.",
    "practicePrompt": "This week, talk with a grown-up about which parts of your life are private and who you share them with.",
    "story": {
      "levels": [
        {
          "steps": [
            {
              "type": "narrative",
              "illustration": "privacy-uncomfortable",
              "kicker": "Step 1",
              "text": "Alex is changing clothes in the bedroom with the door closed, when a younger cousin tries to walk in without knocking.",
              "cta": "story_next"
            },
            {
              "type": "decision",
              "illustration": "privacy-uncomfortable",
              "kicker": "What should Alex do?",
              "text": "Alex wants some privacy right now. What’s okay for Alex to say?",
              "choices": [
                {
                  "text": "Say, “Please knock and wait — I need privacy right now,” and ask them to close the door.",
                  "correct": true,
                  "feedback": "Yes! It’s okay to ask for privacy and for people to knock first."
                },
                {
                  "text": "Just let them come in since they’re family.",
                  "correct": false,
                  "outcome": [
                    "Alex lets the cousin come in.",
                    "Alex is still changing clothes.",
                    "The cousin walks right in before Alex is dressed."
                  ],
                  "feedback": "Even family should knock and respect your privacy — it’s okay to ask for that, every time."
                }
              ]
            },
            {
              "type": "dialogue",
              "illustration": "privacy-safe",
              "lines": [
                {
                  "speaker": "Cousin",
                  "text": "Sorry, I’ll knock next time!"
                },
                {
                  "speaker": "Alex",
                  "text": "Thanks, I just needed a little privacy."
                }
              ],
              "choices": [
                {
                  "text": "Alex should have just let the cousin walk in since they’re family.",
                  "correct": false,
                  "outcome": [
                    "Alex thinks family can always walk in.",
                    "Next time, Alex doesn’t ask them to knock.",
                    "People keep walking in. Alex never gets private time."
                  ],
                  "feedback": "Even family should knock and wait — asking for privacy was fine."
                },
                {
                  "text": "Asking for privacy was okay, even with family.",
                  "correct": true,
                  "feedback": "Yes — asking for privacy is always okay, even with family."
                }
              ]
            },
            {
              "type": "narrative",
              "illustration": "privacy-safe",
              "kicker": "Step 2",
              "text": "The cousin knocks next time and waits outside until Alex is ready. Alex feels comfortable.",
              "cta": "story_next"
            },
            {
              "type": "decision",
              "illustration": "privacy-safe",
              "kicker": "One more check",
              "text": "Is it okay to ask for privacy in the bathroom or while changing clothes?",
              "choices": [
                {
                  "text": "Yes — that’s a normal, healthy thing to ask for.",
                  "correct": true,
                  "feedback": "Exactly right. Everyone deserves privacy for things like changing clothes or using the bathroom."
                },
                {
                  "text": "No — you should never close a door or ask for space.",
                  "correct": false,
                  "outcome": [
                    "Alex thinks doors must stay open.",
                    "Alex changes with the door open.",
                    "People walk by and look in. Alex has no privacy."
                  ],
                  "feedback": "Not true — closing the door and asking for privacy in those moments is healthy and normal."
                }
              ]
            },
            {
              "type": "dialogue",
              "illustration": "privacy-safe",
              "lines": [
                {
                  "speaker": "Alex",
                  "text": "Is it weird that I like to close the door when I change?"
                },
                {
                  "speaker": "Parent",
                  "text": "Not at all — everyone deserves privacy for that."
                }
              ],
              "choices": [
                {
                  "text": "You should never close a door or ask for space.",
                  "correct": false,
                  "outcome": [
                    "Alex thinks asking for space is wrong.",
                    "Alex stops closing the bathroom door.",
                    "People can walk in anytime. Alex has no private space."
                  ],
                  "feedback": "That’s not right — closing the door for privacy is healthy and normal."
                },
                {
                  "text": "It’s a normal, healthy thing to want privacy.",
                  "correct": true,
                  "feedback": "Exactly right — wanting privacy is completely normal."
                }
              ],
              "replySpeaker": "Parent"
            },
            {
              "type": "decision",
              "illustration": "privacy-safe",
              "kicker": "One more check",
              "text": "Later, the cousin is in the bathroom with the door closed. Alex needs a toothbrush from in there. What should Alex do?",
              "choices": [
                {
                  "text": "Open the door and walk right in.",
                  "correct": false,
                  "outcome": [
                    "Alex opens the door.",
                    "The cousin says, “Hey! I need privacy!”",
                    "The cousin feels upset."
                  ],
                  "feedback": "Knock and wait first. Everyone deserves privacy, the same as you."
                },
                {
                  "text": "Knock and wait until the cousin is done.",
                  "correct": true,
                  "feedback": "Yes — knock and wait. Everyone deserves privacy, the same as you."
                }
              ]
            },
            {
              "type": "matching",
              "illustration": "privacy-safe",
              "kicker": "Match them up!",
              "text": "Tap an idea on the left, then tap what it means on the right.",
              "pairs": [
                {
                  "left": "Asking for privacy",
                  "right": "Okay to do, even with family"
                },
                {
                  "left": "Respecting someone else’s privacy",
                  "right": "Knocking and waiting for them too"
                },
                {
                  "left": "Privacy",
                  "right": "A two-way respect everyone deserves equally"
                }
              ]
            }
          ],
          "recap": [
            "It’s okay to ask people to knock and wait before coming in.",
            "Everyone deserves privacy for things like changing clothes or the bathroom.",
            "This is true even with family members.",
            "Respecting other people’s privacy (knocking, waiting) matters too.",
            "Privacy is a two-way respect — everyone deserves it equally."
          ],
          "flashcards": [
            {
              "front": "Your cousin opens your door while you are changing clothes.",
              "back": "“Please knock first.”",
              "act": "Ask them to close the door and wait.",
              "say": true,
              "alts": [
                "{who} walks into your room without knocking.",
                "{who} opens the bathroom door while you are inside."
              ],
              "slots": {
                "who": [
                  "Your brother",
                  "Your sister",
                  "Your cousin",
                  "A friend"
                ]
              }
            },
            {
              "front": "Your little brother walks right into the bathroom while you are in there.",
              "back": "“Please knock first.”",
              "act": "Ask him to close the door and wait.",
              "say": true
            },
            {
              "front": "Someone knocks on your door while you are getting dressed.",
              "back": "“I’m changing. Please wait.”",
              "act": "Finish changing, then open the door.",
              "say": true,
              "alts": [
                "{who} knocks and asks, “Can I come in?” You are putting on your {clothes}."
              ],
              "slots": {
                "who": [
                  "Your sister",
                  "Your brother",
                  "Your cousin",
                  "Your grandma"
                ],
                "clothes": [
                  "pajamas",
                  "swimsuit",
                  "school clothes"
                ]
              }
            },
            {
              "front": "At a sleepover, your friend wants to come into the bathroom while you put on your pajamas.",
              "back": "“I’m changing. Please wait.”",
              "act": "Close the door and finish. Then come out.",
              "say": true
            },
            {
              "front": "You want to take a picture of your friend with the tablet.",
              "back": "“Can I take your picture?”",
              "act": "Wait for them to say yes. If they say no, put the tablet away.",
              "say": true,
              "alts": [
                "You want to take a photo of {who} {when}."
              ],
              "slots": {
                "who": [
                  "your brother",
                  "your sister",
                  "your friend",
                  "your cousin"
                ],
                "when": [
                  "at the park",
                  "making a silly face",
                  "at lunch"
                ]
              }
            },
            {
              "front": "You want to take a picture of the new kid in your class.",
              "back": "“Can I take your picture?”",
              "act": "Wait for them to say yes. If they say no, don’t take it.",
              "say": true
            },
            {
              "front": "Someone wants to take your picture while you are changing clothes.",
              "back": "“No pictures, please.”",
              "act": "Say it, then tell your grown-up.",
              "say": true,
              "alts": [
                {
                  "front": "{who} points a camera at you when you don’t want a picture.",
                  "act": "Tell your grown-up if they don’t stop."
                },
                {
                  "front": "Someone wants to take a picture of you while you are {doing}.",
                  "act": "Tell your grown-up if they don’t stop."
                }
              ],
              "slots": {
                "who": [
                  "Your cousin",
                  "A kid at school",
                  "Your big brother"
                ],
                "doing": [
                  "crying",
                  "in the bathroom",
                  "getting dressed"
                ]
              }
            },
            {
              "front": "A kid at the pool tries to take a picture of you in the changing room.",
              "back": "“No pictures, please.”",
              "act": "Tell your grown-up right away.",
              "say": true
            },
            {
              "front": "You want to go into the bathroom, and the door is closed.",
              "back": "“I knock and wait.”",
              "act": "Knock on the door and wait for an answer.",
              "say": true,
              "alts": [
                "You want to go into {room}, and the door is closed."
              ],
              "slots": {
                "room": [
                  "your sister’s room",
                  "your brother’s room",
                  "your parents’ room",
                  "your grandma’s room"
                ]
              }
            },
            {
              "front": "Your friend is changing in the bedroom with the door closed.",
              "back": "“I knock and wait.”",
              "act": "Knock and wait until they say, “Come in.”",
              "say": true
            }
          ]
        },
        {
          "steps": [
            {
              "type": "narrative",
              "illustration": "privacy-uncomfortable",
              "kicker": "Step 1",
              "text": "An online friend Alex only knows from a kids’ game wants to know Alex’s home address and what school Alex goes to.",
              "cta": "story_next"
            },
            {
              "type": "decision",
              "illustration": "privacy-uncomfortable",
              "kicker": "What should Alex do?",
              "text": "This is personal information being asked for online. What’s the safest choice?",
              "choices": [
                {
                  "text": "Share it since it’s just a game friend.",
                  "correct": false,
                  "outcome": [
                    "Alex types in Alex’s home address and school name.",
                    "Now someone Alex only knows from a game knows where Alex lives and goes every day.",
                    "Alex can’t take the information back, and no grown-up knows it was shared."
                  ],
                  "feedback": "Even a friendly online game contact shouldn’t get your address or school name — that’s private information best kept between you and people you know in real life, with a trusted adult’s okay."
                },
                {
                  "text": "Say, “I don’t share that kind of info online,” and tell a trusted adult about the question.",
                  "correct": true,
                  "feedback": "Yes — keeping that information private online, and telling a trusted adult, is exactly the safe response."
                }
              ]
            },
            {
              "type": "dialogue",
              "illustration": "privacy-uncomfortable",
              "lines": [
                {
                  "speaker": "Online friend",
                  "text": "What’s your address and what school do you go to?"
                },
                {
                  "speaker": "Alex",
                  "text": "I don’t share that kind of info online."
                }
              ],
              "choices": [
                {
                  "text": "Alex should have shared it since it’s just a game friend.",
                  "correct": false,
                  "outcome": [
                    "Alex starts thinking game friends can know everything.",
                    "The next time someone in a game asks, Alex shares the address right away.",
                    "Now people Alex has never really met know where Alex lives."
                  ],
                  "feedback": "Even a game friend shouldn’t get that information — keeping it private was right."
                },
                {
                  "text": "Keeping that information private was the right response.",
                  "correct": true,
                  "feedback": "Yes — keeping personal details private online is exactly the safe response."
                }
              ]
            },
            {
              "type": "narrative",
              "illustration": "privacy-safe",
              "kicker": "Step 2",
              "text": "Alex tells a parent, who explains that personal details like addresses and schools should stay private online.",
              "cta": "story_next"
            },
            {
              "type": "decision",
              "illustration": "privacy-safe",
              "kicker": "One more check",
              "text": "What kinds of information count as “private” and shouldn’t be shared with people you only know online?",
              "choices": [
                {
                  "text": "Your address, full name, school name, and phone number.",
                  "correct": true,
                  "feedback": "Exactly — those details can help a stranger find you in real life, so they should stay private."
                },
                {
                  "text": "Only your favorite color and favorite snack.",
                  "correct": false,
                  "outcome": [
                    "Alex believes only things like a favorite color are private.",
                    "So Alex keeps the favorite color secret but shares the school name and phone number.",
                    "The truly private details are now out there with someone Alex only knows online."
                  ],
                  "feedback": "Favorite color or snack usually isn’t risky to share — the concern is information like your address, school, or phone number."
                }
              ]
            },
            {
              "type": "dialogue",
              "illustration": "privacy-safe",
              "lines": [
                {
                  "speaker": "Parent",
                  "text": "Good thing you told me about that question."
                },
                {
                  "speaker": "Alex",
                  "text": "Is my favorite color private too?"
                }
              ],
              "choices": [
                {
                  "text": "Every single detail about yourself is equally private.",
                  "correct": false,
                  "outcome": [
                    "Alex decides every detail is just as private as an address.",
                    "Alex won’t even say a favorite color or snack, and the chat goes quiet.",
                    "Friends start chatting without Alex, and the next game invite goes to someone else."
                  ],
                  "feedback": "Not everything is equally private — a favorite color usually isn’t risky to share."
                },
                {
                  "text": "Things like your address or school matter more than something like a favorite color.",
                  "correct": true,
                  "feedback": "Exactly right — the real concern is identifying details, not every little fact."
                }
              ],
              "replySpeaker": "Parent"
            },
            {
              "type": "decision",
              "illustration": "privacy-safe",
              "kicker": "One more check",
              "text": "A few days later, a new player in the game asks, “What’s your phone number? I want to text you.” What should Alex do?",
              "choices": [
                {
                  "text": "Give the phone number, since texting is fun.",
                  "correct": false,
                  "outcome": [
                    "Alex types the phone number.",
                    "Now someone Alex only knows online can text Alex at any time.",
                    "Alex’s parent is worried and has to block that number."
                  ],
                  "feedback": "A phone number is private information. Say “I don’t share that kind of info online,” and tell a trusted adult."
                },
                {
                  "text": "Say “I don’t share that kind of info online,” and tell a parent.",
                  "correct": true,
                  "feedback": "Yes — a phone number stays private online, and telling a parent helps keep you safe."
                },
                {
                  "text": "Keep playing and don’t tell anyone about the question.",
                  "correct": false,
                  "outcome": [
                    "Alex says nothing and keeps playing.",
                    "The player keeps asking for the number.",
                    "No grown-up knows, so no one can help."
                  ],
                  "feedback": "Telling a trusted adult is part of staying safe. Keep the number private and tell a grown-up."
                }
              ]
            },
            {
              "type": "matching",
              "illustration": "privacy-safe",
              "kicker": "Match them up!",
              "text": "Tap an idea on the left, then tap what it means on the right.",
              "pairs": [
                {
                  "left": "Your address, full name, school, and phone number",
                  "right": "Should stay private online"
                },
                {
                  "left": "A favorite color or snack",
                  "right": "Usually not risky to share"
                },
                {
                  "left": "“I don’t share that kind of info online”",
                  "right": "A good response to a personal question online"
                }
              ]
            }
          ],
          "recap": [
            "Keep your address, full name, school, and phone number private online.",
            "It’s okay to say “I don’t share that” if someone online asks for private details.",
            "Tell a trusted adult if someone online asks for personal information.",
            "Privacy online protects you from people you don’t actually know finding you in real life.",
            "Details like your address matter more than something like a favorite color, because they can reveal where you actually are."
          ],
          "flashcards": [
            {
              "front": "A game friend asks for your home address.",
              "back": "“That’s private information.”",
              "act": "Don’t answer. Tell a trusted adult about the question.",
              "say": true,
              "alts": [
                "Someone you only know online asks for your {info}.",
                "A quiz online says, “Type your {info} to see your result!”"
              ],
              "slots": {
                "info": [
                  "full name",
                  "school name",
                  "phone number",
                  "home address"
                ]
              }
            },
            {
              "front": "A player asks, “What school do you go to? What grade are you in?”",
              "back": "“That’s private information.”",
              "act": "Don’t answer. Tell a trusted adult about the question.",
              "say": true
            },
            {
              "front": "Your friend says, “Tell me your password so I can play your game.”",
              "back": "“My password is private.”",
              "act": "Don’t tell. Only your parent can know your password.",
              "say": true,
              "alts": [
                "{who} asks for your {account} password.",
                "A friend says, “Best friends share passwords.”"
              ],
              "slots": {
                "who": [
                  "A classmate",
                  "Your best friend",
                  "An older kid",
                  "Someone in a game"
                ],
                "account": [
                  "tablet",
                  "game",
                  "email"
                ]
              }
            },
            {
              "front": "A kid at school watches you type your password and asks what it is.",
              "back": "“My password is private.”",
              "act": "Don’t tell. Only your parent can know your password.",
              "say": true
            },
            {
              "front": "Your friend takes a picture of you and says, “I’m posting this!”",
              "back": "“Please ask me before you post that.”",
              "act": "Say what is okay. Tell a grown-up if they post it anyway.",
              "say": true,
              "alts": [
                "{who} wants to post a video of you {doing}."
              ],
              "slots": {
                "who": [
                  "Your cousin",
                  "A classmate",
                  "Your teammate"
                ],
                "doing": [
                  "singing",
                  "falling off your bike",
                  "dancing"
                ]
              }
            },
            {
              "front": "A classmate films you at lunch and says it’s going online.",
              "back": "“Please ask me before you post that.”",
              "act": "Say what is okay. Tell a grown-up if they post it anyway.",
              "say": true
            },
            {
              "front": "You want to post a photo of your friend.",
              "back": "“Is it okay if I post this?”",
              "act": "Post it only if they say yes.",
              "say": true,
              "alts": [
                "You took a funny picture of {who}, and you want to share it {where}."
              ],
              "slots": {
                "who": [
                  "your brother",
                  "your friend",
                  "your cousin",
                  "your teammate"
                ],
                "where": [
                  "in the family chat",
                  "on your game profile",
                  "with your class"
                ]
              }
            },
            {
              "front": "You want to share a video of your friend doing a trick.",
              "back": "“Is it okay if I post this?”",
              "act": "Share it only if they say yes.",
              "say": true
            },
            {
              "front": "Your brother keeps reading your diary.",
              "back": "“Please give me some privacy.”",
              "act": "Ask them to stop. Tell a grown-up if it keeps happening.",
              "say": true,
              "alts": [
                "{who} keeps coming into the bathroom while you are in there.",
                "{who} reads the messages on your tablet over your shoulder."
              ],
              "slots": {
                "who": [
                  "Your brother",
                  "Your sister",
                  "Your cousin"
                ]
              }
            },
            {
              "front": "A friend at a sleepover tries to open the bathroom door while you are changing.",
              "back": "“Please give me some privacy.”",
              "act": "Ask them to stop. Tell a grown-up if it keeps happening.",
              "say": true
            }
          ]
        },
        {
          "steps": [
            {
              "type": "narrative",
              "illustration": "privacy-uncomfortable",
              "kicker": "Step 1",
              "text": "Alex’s friend wants to post a photo of Alex, with the school name visible in the background, on a public social media account.",
              "cta": "story_next"
            },
            {
              "type": "decision",
              "illustration": "privacy-uncomfortable",
              "kicker": "What should Alex do?",
              "text": "The photo would be posted publicly and shows identifying details. What’s the best choice?",
              "choices": [
                {
                  "text": "Let them post it since it’s just a photo.",
                  "correct": false,
                  "outcome": [
                    "Alex lets the friend post the photo with the school name showing.",
                    "The public post gets shared around, and people Alex doesn’t know can see exactly which school Alex goes to.",
                    "Now strangers can figure out where Alex is every weekday, and the post has been copied too many times to fully take back."
                  ],
                  "feedback": "A public photo showing identifying details like a school name can reveal more than it seems — it’s worth asking your friend to check first or crop that part out."
                },
                {
                  "text": "Ask the friend to check with Alex before posting, and suggest cropping out or blurring the school name if it does get posted.",
                  "correct": true,
                  "feedback": "Yes — asking to be consulted first, and being thoughtful about identifying details in the background, is a smart privacy habit."
                },
                {
                  "text": "Get upset and never speak to the friend again over one photo.",
                  "correct": false,
                  "outcome": [
                    "Alex gets upset and stops talking to the friend completely over the photo.",
                    "The friend keeps texting to ask what’s wrong, and other friends start taking sides.",
                    "Alex loses a friendship, and the photo question never actually gets worked out."
                  ],
                  "feedback": "That’s an extreme reaction — a calm conversation about asking first and being careful with identifying details works better."
                }
              ]
            },
            {
              "type": "dialogue",
              "illustration": "privacy-uncomfortable",
              "lines": [
                {
                  "speaker": "Friend",
                  "text": "Can I post this photo of you?"
                },
                {
                  "speaker": "Alex",
                  "text": "Sure — just show me before you post it, and maybe crop out the school name."
                }
              ],
              "choices": [
                {
                  "text": "Alex should have just let the friend post it without asking.",
                  "correct": false,
                  "outcome": [
                    "Alex starts thinking friends don’t need to ask before posting.",
                    "Next time, the friend posts a photo showing Alex’s street sign without checking.",
                    "Identifying details end up public before Alex even knows the photo exists."
                  ],
                  "feedback": "Letting them post without checking risks sharing identifying details by accident."
                },
                {
                  "text": "Asking the friend to check first was a smart privacy habit.",
                  "correct": true,
                  "feedback": "Yes — checking first is exactly the smart privacy habit here."
                }
              ]
            },
            {
              "type": "narrative",
              "illustration": "privacy-safe",
              "kicker": "Step 2",
              "text": "The friend agrees to always ask first and crops the school name out of the photo before posting.",
              "cta": "story_next"
            },
            {
              "type": "decision",
              "illustration": "privacy-safe",
              "kicker": "One more check",
              "text": "Why do things like a school name or house number in the background of a public photo matter for privacy, even if the photo itself seems harmless?",
              "choices": [
                {
                  "text": "Because those details can help a stranger figure out where you spend time, even without meaning to share that.",
                  "correct": true,
                  "feedback": "Exactly — privacy isn’t just about what you say directly, it’s also about details that show up by accident, like in a photo’s background."
                },
                {
                  "text": "Because photos with any background at all should never be posted by anyone.",
                  "correct": false,
                  "outcome": [
                    "Alex believes no photo with any background should ever be posted.",
                    "Alex starts refusing every photo — at birthdays, games, and school trips — and asks friends to delete harmless pictures.",
                    "Friends stop inviting Alex into group pictures, and Alex is missing from the class trip photos."
                  ],
                  "feedback": "That’s too strict — the specific concern is identifying details like a school name or address, not backgrounds in general."
                }
              ]
            },
            {
              "type": "dialogue",
              "illustration": "privacy-safe",
              "lines": [
                {
                  "speaker": "Friend",
                  "text": "I cropped out the school name like you asked."
                },
                {
                  "speaker": "Alex",
                  "text": "Does a background detail really matter that much?"
                }
              ],
              "choices": [
                {
                  "text": "Background details never actually reveal anything private.",
                  "correct": false,
                  "outcome": [
                    "Alex decides background details never really reveal anything.",
                    "Alex posts a photo with the house number clearly showing behind Alex.",
                    "Anyone who sees the public post can now figure out where Alex lives."
                  ],
                  "feedback": "They actually can — background details can reveal information by accident."
                },
                {
                  "text": "Background details can reveal things by accident, even without meaning to share them.",
                  "correct": true,
                  "feedback": "Exactly right — that’s why it was worth cropping out."
                }
              ],
              "replySpeaker": "Friend"
            },
            {
              "type": "sequence",
              "illustration": "privacy-safe",
              "kicker": "What comes next?",
              "stepsSoFar": [
                "A friend wanted to post a photo of Alex with the school name visible in the background.",
                "Alex asked the friend to check first and crop out the school name.",
                "The friend agreed and cropped the school name out before posting."
              ],
              "text": "Another friend later says it’s overreacting to worry about a school name showing up in a photo background. What should Alex remember?",
              "choices": [
                {
                  "text": "A background detail like a school name is too small to matter for privacy.",
                  "correct": false,
                  "outcome": [
                    "Alex decides a school name in the background is too small to matter.",
                    "Alex stops checking photos before they’re posted, and several show the school name and nearby street.",
                    "Bit by bit, strangers online can piece together where Alex spends time, without Alex ever meaning to share it."
                  ],
                  "feedback": "That’s too dismissive — small background details can still reveal identifying information."
                },
                {
                  "text": "Background details can reveal identifying information by accident, even in an otherwise normal photo.",
                  "correct": true,
                  "feedback": "Exactly — that’s why it was worth checking and cropping it out."
                }
              ]
            }
          ],
          "recap": [
            "Ask friends to check with you before posting photos of you publicly.",
            "Identifying details in the background (school names, addresses) matter for privacy, even in an otherwise normal photo.",
            "A calm conversation about privacy habits is more effective than getting upset.",
            "Privacy online includes details that show up by accident, not just information you say directly.",
            "A calm conversation is what actually helps someone change their habit for good."
          ],
          "flashcards": [
            {
              "front": "Your friend wants to post a photo of you, and your school name shows in the background.",
              "back": "“Please crop that out before you post.”",
              "act": "Look at the photo together before it gets posted.",
              "say": true,
              "alts": [
                "A friend wants to post a public photo of you that shows {detail}."
              ],
              "slots": {
                "detail": [
                  "your house number",
                  "your street sign",
                  "your school logo",
                  "your car’s license plate",
                  "your team jersey with your town’s name"
                ]
              }
            },
            {
              "front": "A teammate’s video shows your address on a package behind you.",
              "back": "“Please crop that out before you post.”",
              "act": "Look at the video together before it gets posted.",
              "say": true
            },
            {
              "front": "A friend posted a photo of you without asking.",
              "back": "“Please take it down. I didn’t say yes.”",
              "act": "If they won’t, use the report button and tell a trusted adult.",
              "say": true,
              "alts": [
                "{who} posted {thing} without asking you first."
              ],
              "slots": {
                "who": [
                  "Your cousin",
                  "A classmate",
                  "A teammate",
                  "Your friend"
                ],
                "thing": [
                  "a photo of you",
                  "a video of you",
                  "a screenshot of your private messages"
                ]
              }
            },
            {
              "front": "Someone tagged you in a post that shows where you live.",
              "back": "“Please take it down. I didn’t say yes.”",
              "act": "If they won’t, use the report button and tell a trusted adult.",
              "say": true
            },
            {
              "front": "You want to post a group photo from the party.",
              "back": "“Is it okay if I post this and tag you?”",
              "act": "Post or tag only the people who say yes.",
              "say": true,
              "alts": [
                "You want to post a video of {who} {doing}."
              ],
              "slots": {
                "who": [
                  "your friend",
                  "your teammate",
                  "your lab partner"
                ],
                "doing": [
                  "dancing",
                  "singing in the car",
                  "doing a skateboard trick"
                ]
              }
            },
            {
              "front": "You took a funny photo of your friend at lunch and want to share it.",
              "back": "“Is it okay if I post this and tag you?”",
              "act": "Share it only if they say yes.",
              "say": true
            },
            {
              "front": "A new app asks, “Share your location with friends?”",
              "back": "“I keep my location off.”",
              "act": "Keep it off, or share it only with your parents.",
              "say": true,
              "alts": [
                "{who} asks you to turn on location sharing so they can see where you are.",
                {
                  "front": "You want to post a live video from {place}.",
                  "act": "Post it later, after you leave, without your location."
                }
              ],
              "slots": {
                "who": [
                  "A friend from school",
                  "Someone you met online",
                  "A group chat"
                ],
                "place": [
                  "your house",
                  "your bus stop",
                  "the park you go to every day"
                ]
              }
            },
            {
              "front": "A photo app wants to add your location to every post.",
              "back": "“I keep my location off.”",
              "act": "Keep it off, or share it only with your parents.",
              "say": true
            },
            {
              "front": "Your friend says, “If you trust me, you’ll give me your password.”",
              "back": "“My password stays private.”",
              "act": "Don’t share it. Only a parent can know it.",
              "say": true,
              "alts": [
                "{who} asks for your {account} password.",
                {
                  "front": "You find out a friend saw your password.",
                  "act": "Change your password today."
                }
              ],
              "slots": {
                "who": [
                  "Someone you’re dating",
                  "A close friend",
                  "A teammate"
                ],
                "account": [
                  "phone",
                  "social media",
                  "email"
                ]
              }
            },
            {
              "front": "Someone offers to “fix” your account if you give them your password.",
              "back": "“My password stays private.”",
              "act": "Say no. Ask a parent for help instead.",
              "say": true
            }
          ]
        }
      ]
    },
    "flashcards": [
      {
        "front": "Is it okay to ask someone to knock before entering while you’re changing?",
        "back": "Yes — that’s a normal, healthy thing to ask for."
      },
      {
        "front": "A game friend online asks for your address and school. What should you do?",
        "back": "Say you don’t share that online, and tell a trusted adult."
      },
      {
        "front": "What kinds of details should stay private online?",
        "back": "Your address, full name, school name, and phone number."
      },
      {
        "front": "Why should a friend ask before posting your photo publicly?",
        "back": "So you can both check for private details, like a school name in the background."
      },
      {
        "front": "Can background details in a photo reveal private information?",
        "back": "Yes — things like a school name or address can show up by accident."
      },
      {
        "front": "Does privacy only apply to strangers?",
        "back": "No — it applies to family and friends too."
      }
    ],
    "video": {
      "youtubeId": "MjPpG2e71Ec",
      "title": "Understanding privacy",
      "checkpoints": [
        {
          "time": 20,
          "question": "Someone tries to walk in while the character is changing. What should the character say?",
          "choices": [
            {
              "text": "Ask them to knock and wait.",
              "correct": true
            },
            {
              "text": "Let them come in anyway.",
              "correct": false
            }
          ]
        },
        {
          "time": 55,
          "question": "An online game friend asks for the character’s home address. What should they do?",
          "choices": [
            {
              "text": "Say no and tell a trusted adult.",
              "correct": true
            },
            {
              "text": "Share it since it’s a friend.",
              "correct": false
            }
          ]
        }
      ]
    }
  },
  "es": {
    "title": "Privacidad",
    "tagline": "Entender la privacidad personal — tu cuerpo, tu espacio, tu información.",
    "practicePrompt": "Esta semana, habla con un adulto sobre qué partes de tu vida son privadas y con quién las compartes.",
    "story": {
      "levels": [
        {
          "steps": [
            {
              "type": "narrative",
              "illustration": "privacy-uncomfortable",
              "kicker": "Paso 1",
              "text": "Alex se está cambiando de ropa en su habitación con la puerta cerrada, cuando un primo menor intenta entrar sin tocar la puerta.",
              "cta": "story_next"
            },
            {
              "type": "decision",
              "illustration": "privacy-uncomfortable",
              "kicker": "¿Qué debería hacer Alex?",
              "text": "Alex quiere privacidad en este momento. ¿Qué está bien que Alex diga?",
              "choices": [
                {
                  "text": "Decir: “Por favor toca la puerta y espera — necesito privacidad ahora”, y pedirle que cierre la puerta.",
                  "correct": true,
                  "feedback": "¡Sí! Está bien pedir privacidad y que la gente toque la puerta primero."
                },
                {
                  "text": "Simplemente dejarlo entrar ya que es familia.",
                  "correct": false,
                  "outcome": [
                    "Alex deja entrar al primo.",
                    "Alex todavía se está cambiando de ropa.",
                    "El primo entra antes de que Alex esté vestido."
                  ],
                  "feedback": "Incluso la familia debería tocar la puerta y respetar tu privacidad — está bien pedir eso, siempre."
                }
              ]
            },
            {
              "type": "dialogue",
              "illustration": "privacy-safe",
              "lines": [
                {
                  "speaker": "Primo",
                  "text": "¡Perdón, tocaré la puerta la próxima vez!"
                },
                {
                  "speaker": "Alex",
                  "text": "Gracias, solo necesitaba un poco de privacidad."
                }
              ],
              "choices": [
                {
                  "text": "Alex debería haber dejado entrar al primo ya que es familia.",
                  "correct": false,
                  "outcome": [
                    "Alex cree que la familia siempre puede entrar.",
                    "La próxima vez, Alex no pide que toquen.",
                    "La gente sigue entrando. Alex nunca tiene tiempo privado."
                  ],
                  "feedback": "Incluso la familia debería tocar y esperar — pedir privacidad estuvo bien."
                },
                {
                  "text": "Pedir privacidad estuvo bien, incluso con familia.",
                  "correct": true,
                  "feedback": "Sí — pedir privacidad siempre está bien, incluso con familia."
                }
              ]
            },
            {
              "type": "narrative",
              "illustration": "privacy-safe",
              "kicker": "Paso 2",
              "text": "El primo toca la puerta la próxima vez y espera afuera hasta que Alex termina. Alex se siente a gusto.",
              "cta": "story_next"
            },
            {
              "type": "decision",
              "illustration": "privacy-safe",
              "kicker": "Una pregunta más",
              "text": "¿Está bien pedir privacidad en el baño o al cambiarte de ropa?",
              "choices": [
                {
                  "text": "Sí — eso es algo normal y saludable de pedir.",
                  "correct": true,
                  "feedback": "Exactamente correcto. Todos merecen privacidad para cosas como cambiarse de ropa o usar el baño."
                },
                {
                  "text": "No — nunca deberías cerrar una puerta o pedir espacio.",
                  "correct": false,
                  "outcome": [
                    "Alex cree que la puerta debe estar abierta.",
                    "Alex se cambia con la puerta abierta.",
                    "La gente pasa y mira hacia adentro. Alex no tiene privacidad."
                  ],
                  "feedback": "No es cierto — cerrar la puerta y pedir privacidad en esos momentos es saludable y normal."
                }
              ]
            },
            {
              "type": "dialogue",
              "illustration": "privacy-safe",
              "lines": [
                {
                  "speaker": "Alex",
                  "text": "¿Es raro que me guste cerrar la puerta cuando me cambio?"
                },
                {
                  "speaker": "Mamá o papá",
                  "text": "Para nada — todos merecen privacidad para eso."
                }
              ],
              "choices": [
                {
                  "text": "Nunca deberías cerrar una puerta o pedir espacio.",
                  "correct": false,
                  "outcome": [
                    "Alex cree que pedir espacio está mal.",
                    "Alex deja de cerrar la puerta del baño.",
                    "La gente puede entrar en cualquier momento. Alex no tiene espacio privado."
                  ],
                  "feedback": "Eso no es correcto — cerrar la puerta para tener privacidad es saludable y normal."
                },
                {
                  "text": "Es algo normal y saludable querer privacidad.",
                  "correct": true,
                  "feedback": "Exactamente correcto — querer privacidad es completamente normal."
                }
              ],
              "replySpeaker": "Mamá o papá"
            },
            {
              "type": "decision",
              "illustration": "privacy-safe",
              "kicker": "Una pregunta más",
              "text": "Más tarde, el primo está en el baño con la puerta cerrada. Alex necesita su cepillo de dientes, que está ahí. ¿Qué debe hacer Alex?",
              "choices": [
                {
                  "text": "Abrir la puerta y entrar.",
                  "correct": false,
                  "outcome": [
                    "Alex abre la puerta.",
                    "El primo dice: “¡Oye! ¡Necesito privacidad!”",
                    "El primo se siente molesto."
                  ],
                  "feedback": "Primero toca la puerta y espera. Todos merecen privacidad, igual que tú."
                },
                {
                  "text": "Tocar la puerta y esperar a que el primo termine.",
                  "correct": true,
                  "feedback": "Sí — toca la puerta y espera. Todos merecen privacidad, igual que tú."
                }
              ]
            },
            {
              "type": "matching",
              "illustration": "privacy-safe",
              "kicker": "¡Empareja!",
              "text": "Toca una idea a la izquierda, luego toca lo que significa a la derecha.",
              "pairs": [
                {
                  "left": "Pedir privacidad",
                  "right": "Está bien hacerlo, incluso con familia"
                },
                {
                  "left": "Respetar la privacidad de otra persona",
                  "right": "Tocar la puerta y esperar también"
                },
                {
                  "left": "La privacidad",
                  "right": "Un respeto de ida y vuelta que todos merecen por igual"
                }
              ]
            }
          ],
          "recap": [
            "Está bien pedirle a la gente que toque la puerta y espere antes de entrar.",
            "Todos merecen privacidad para cosas como cambiarse de ropa o el baño.",
            "Esto es cierto incluso con familiares.",
            "Respetar la privacidad de otras personas (tocar la puerta, esperar) también importa.",
            "La privacidad es un respeto de ida y vuelta — todos la merecen por igual."
          ],
          "flashcards": [
            {
              "front": "Tu primo abre tu puerta mientras te cambias de ropa.",
              "back": "“Por favor, toca antes de entrar.”",
              "act": "Pídele que cierre la puerta y espere.",
              "say": true,
              "alts": [
                "{who} entra a tu cuarto sin tocar.",
                "{who} abre la puerta del baño mientras estás adentro."
              ],
              "slots": {
                "who": [
                  "Tu hermano",
                  "Tu hermana",
                  "Tu primo",
                  "Un amigo"
                ]
              }
            },
            {
              "front": "Tu hermanito entra al baño mientras estás adentro.",
              "back": "“Por favor, toca antes de entrar.”",
              "act": "Pídele que cierre la puerta y espere.",
              "say": true
            },
            {
              "front": "Alguien toca tu puerta mientras te vistes.",
              "back": "“Me estoy cambiando. Espera, por favor.”",
              "act": "Termina de cambiarte y luego abre la puerta.",
              "say": true,
              "alts": [
                "{who} toca y pregunta: “¿Puedo pasar?” Te estás poniendo {clothes}."
              ],
              "slots": {
                "who": [
                  "Tu hermana",
                  "Tu hermano",
                  "Tu primo",
                  "Tu abuela"
                ],
                "clothes": [
                  "la pijama",
                  "el traje de baño",
                  "la ropa de la escuela"
                ]
              }
            },
            {
              "front": "En una pijamada, tu amiga quiere entrar al baño mientras te pones la pijama.",
              "back": "“Me estoy cambiando. Espera, por favor.”",
              "act": "Cierra la puerta y termina. Después sales.",
              "say": true
            },
            {
              "front": "Quieres tomarle una foto a tu amigo con la tableta.",
              "back": "“¿Te puedo tomar una foto?”",
              "act": "Espera a que diga que sí. Si dice que no, guarda la tableta.",
              "say": true,
              "alts": [
                "Quieres tomarle una foto a {who} {when}."
              ],
              "slots": {
                "who": [
                  "tu hermano",
                  "tu hermana",
                  "tu amiga",
                  "tu primo"
                ],
                "when": [
                  "en el parque",
                  "haciendo una cara chistosa",
                  "a la hora del almuerzo"
                ]
              }
            },
            {
              "front": "Quieres tomarle una foto al niño nuevo de tu clase.",
              "back": "“¿Te puedo tomar una foto?”",
              "act": "Espera a que diga que sí. Si dice que no, no se la tomes.",
              "say": true
            },
            {
              "front": "Alguien quiere tomarte una foto mientras te cambias de ropa.",
              "back": "“No quiero fotos, por favor.”",
              "act": "Dilo, y luego cuéntale a tu mamá o tu papá.",
              "say": true,
              "alts": [
                {
                  "front": "{who} te apunta con una cámara cuando no quieres fotos.",
                  "act": "Cuéntale a tu mamá o tu papá si no para."
                },
                {
                  "front": "Alguien quiere tomarte una foto mientras estás {doing}.",
                  "act": "Cuéntale a tu mamá o tu papá si no para."
                }
              ],
              "slots": {
                "who": [
                  "Tu primo",
                  "Un niño de la escuela",
                  "Tu hermano mayor"
                ],
                "doing": [
                  "llorando",
                  "en el baño",
                  "vistiéndote"
                ]
              }
            },
            {
              "front": "Un niño en la piscina trata de tomarte una foto en el vestidor.",
              "back": "“No quiero fotos, por favor.”",
              "act": "Cuéntale a tu mamá o tu papá enseguida.",
              "say": true
            },
            {
              "front": "Quieres entrar al baño y la puerta está cerrada.",
              "back": "“Yo toco y espero.”",
              "act": "Toca la puerta y espera una respuesta.",
              "say": true,
              "alts": [
                "Quieres entrar {room} y la puerta está cerrada."
              ],
              "slots": {
                "room": [
                  "al cuarto de tu hermana",
                  "al cuarto de tu hermano",
                  "al cuarto de tus papás",
                  "al cuarto de tu abuela"
                ]
              }
            },
            {
              "front": "Tu amiga se está cambiando en el cuarto con la puerta cerrada.",
              "back": "“Yo toco y espero.”",
              "act": "Toca y espera hasta que diga: “Pasa”.",
              "say": true
            }
          ]
        },
        {
          "steps": [
            {
              "type": "narrative",
              "illustration": "privacy-uncomfortable",
              "kicker": "Paso 1",
              "text": "Un amigo en línea, a quien Alex solo conoce de un juego para niños, quiere saber la dirección de casa de Alex y a qué escuela va.",
              "cta": "story_next"
            },
            {
              "type": "decision",
              "illustration": "privacy-uncomfortable",
              "kicker": "¿Qué debería hacer Alex?",
              "text": "Están pidiendo información personal en línea. ¿Cuál es la opción más segura?",
              "choices": [
                {
                  "text": "Compartirla ya que es solo un amigo del juego.",
                  "correct": false,
                  "outcome": [
                    "Alex escribe su dirección y el nombre de su escuela.",
                    "Ahora alguien que Alex solo conoce de un juego sabe dónde vive y a dónde va todos los días.",
                    "Alex no puede recuperar la información, y ningún adulto sabe que la compartió."
                  ],
                  "feedback": "Incluso un contacto amigable de un juego en línea no debería obtener tu dirección o el nombre de tu escuela — esa es información privada que se debe mantener entre tú y personas que conoces en la vida real, con el visto bueno de un adulto de confianza."
                },
                {
                  "text": "Decir: “No comparto ese tipo de información en línea”, y contarle a un adulto de confianza sobre la pregunta.",
                  "correct": true,
                  "feedback": "Sí — mantener esa información privada en línea, y contarle a un adulto de confianza, es exactamente la respuesta segura."
                }
              ]
            },
            {
              "type": "dialogue",
              "illustration": "privacy-uncomfortable",
              "lines": [
                {
                  "speaker": "Amigo en línea",
                  "text": "¿Cuál es tu dirección y a qué escuela vas?"
                },
                {
                  "speaker": "Alex",
                  "text": "No comparto ese tipo de información en línea."
                }
              ],
              "choices": [
                {
                  "text": "Alex debería haberla compartido ya que es solo un amigo del juego.",
                  "correct": false,
                  "outcome": [
                    "Alex empieza a pensar que los amigos del juego pueden saberlo todo.",
                    "La próxima vez que alguien en un juego pregunta, Alex comparte su dirección de inmediato.",
                    "Ahora personas que Alex nunca ha conocido de verdad saben dónde vive."
                  ],
                  "feedback": "Ni siquiera un amigo del juego debería obtener esa información — mantenerla privada estuvo bien."
                },
                {
                  "text": "Mantener esa información privada fue la respuesta correcta.",
                  "correct": true,
                  "feedback": "Sí — mantener detalles personales privados en línea es exactamente la respuesta segura."
                }
              ]
            },
            {
              "type": "narrative",
              "illustration": "privacy-safe",
              "kicker": "Paso 2",
              "text": "Alex le cuenta a su mamá o a su papá, quien le explica que los datos personales, como la dirección y la escuela, deben mantenerse privados en línea.",
              "cta": "story_next"
            },
            {
              "type": "decision",
              "illustration": "privacy-safe",
              "kicker": "Una pregunta más",
              "text": "¿Qué tipo de información cuenta como “privada” y no debería compartirse con personas que solo conoces en línea?",
              "choices": [
                {
                  "text": "Tu dirección, nombre completo, nombre de la escuela, y número de teléfono.",
                  "correct": true,
                  "feedback": "Exactamente — esos detalles pueden ayudar a un desconocido a encontrarte en la vida real, así que deben mantenerse privados."
                },
                {
                  "text": "Solo tu color favorito y tu botana favorita.",
                  "correct": false,
                  "outcome": [
                    "Alex cree que solo cosas como el color favorito son privadas.",
                    "Así que Alex guarda en secreto su color favorito pero comparte su escuela y su número de teléfono.",
                    "Los detalles realmente privados ahora los tiene alguien que Alex solo conoce en línea."
                  ],
                  "feedback": "Tu color o botana favorita usualmente no es riesgoso de compartir — la preocupación es información como tu dirección, escuela, o número de teléfono."
                }
              ]
            },
            {
              "type": "dialogue",
              "illustration": "privacy-safe",
              "lines": [
                {
                  "speaker": "Mamá o papá",
                  "text": "Qué bueno que me contaste sobre esa pregunta."
                },
                {
                  "speaker": "Alex",
                  "text": "¿Mi color favorito también es privado?"
                }
              ],
              "choices": [
                {
                  "text": "Cada detalle sobre ti es igualmente privado.",
                  "correct": false,
                  "outcome": [
                    "Alex decide que cada detalle es tan privado como una dirección.",
                    "Alex ni siquiera dice su color o botana favorita, y el chat se queda en silencio.",
                    "Los amigos empiezan a chatear sin Alex, y la próxima invitación a jugar es para otra persona."
                  ],
                  "feedback": "No todo es igualmente privado — un color favorito usualmente no es riesgoso de compartir."
                },
                {
                  "text": "Cosas como tu dirección o escuela importan más que algo como un color favorito.",
                  "correct": true,
                  "feedback": "Exactamente correcto — la preocupación real son los detalles identificables, no cada pequeño dato."
                }
              ],
              "replySpeaker": "Mamá o papá"
            },
            {
              "type": "decision",
              "illustration": "privacy-safe",
              "kicker": "Una pregunta más",
              "text": "Unos días después, un jugador nuevo en el juego pregunta: “¿Cuál es tu número de teléfono? Quiero mandarte mensajes.” ¿Qué debe hacer Alex?",
              "choices": [
                {
                  "text": "Darle el número de teléfono, porque mandar mensajes es divertido.",
                  "correct": false,
                  "outcome": [
                    "Alex escribe su número de teléfono.",
                    "Ahora alguien a quien Alex solo conoce en línea le puede mandar mensajes en cualquier momento.",
                    "Su mamá o papá se preocupa y tiene que bloquear ese número."
                  ],
                  "feedback": "El número de teléfono es información privada. Di: “No comparto ese tipo de información en línea”, y cuéntale a un adulto de confianza."
                },
                {
                  "text": "Decir: “No comparto ese tipo de información en línea”, y contarle a su mamá o papá.",
                  "correct": true,
                  "feedback": "Sí — el número de teléfono se mantiene privado en línea, y contarle a tu mamá o papá te ayuda a estar a salvo."
                },
                {
                  "text": "Seguir jugando y no contarle a nadie sobre la pregunta.",
                  "correct": false,
                  "outcome": [
                    "Alex no dice nada y sigue jugando.",
                    "El jugador sigue pidiendo el número.",
                    "Ningún adulto lo sabe, así que nadie puede ayudar."
                  ],
                  "feedback": "Contarle a un adulto de confianza es parte de estar a salvo. Mantén el número privado y cuéntale a un adulto."
                }
              ]
            },
            {
              "type": "matching",
              "illustration": "privacy-safe",
              "kicker": "¡Empareja!",
              "text": "Toca una idea a la izquierda, luego toca lo que significa a la derecha.",
              "pairs": [
                {
                  "left": "Tu dirección, nombre completo, escuela, y teléfono",
                  "right": "Deben mantenerse privados en línea"
                },
                {
                  "left": "Un color o botana favorita",
                  "right": "Usualmente no es riesgoso de compartir"
                },
                {
                  "left": "\"No comparto ese tipo de información en línea\"",
                  "right": "Una buena respuesta a una pregunta personal en línea"
                }
              ]
            }
          ],
          "recap": [
            "Mantén tu dirección, nombre completo, escuela, y número de teléfono privados en línea.",
            "Está bien decir “no comparto eso” si alguien en línea pide detalles privados.",
            "Cuéntale a un adulto de confianza si alguien en línea pide información personal.",
            "La privacidad en línea te protege de que personas que realmente no conoces te encuentren en la vida real.",
            "Detalles como tu dirección importan más que algo como un color favorito, porque pueden revelar dónde estás en realidad."
          ],
          "flashcards": [
            {
              "front": "Un amigo de un juego te pide la dirección de tu casa.",
              "back": "“Esa es información privada.”",
              "act": "No contestes. Cuéntale a un adulto de confianza sobre la pregunta.",
              "say": true,
              "alts": [
                "Alguien que solo conoces en internet te pide {info}.",
                "Un juego de preguntas en internet dice: “¡Escribe {info} para ver tu resultado!”"
              ],
              "slots": {
                "info": [
                  "tu nombre completo",
                  "el nombre de tu escuela",
                  "tu número de teléfono",
                  "la dirección de tu casa"
                ]
              }
            },
            {
              "front": "Un jugador te pregunta: “¿A qué escuela vas? ¿En qué grado estás?”",
              "back": "“Esa es información privada.”",
              "act": "No contestes. Cuéntale a un adulto de confianza sobre la pregunta.",
              "say": true
            },
            {
              "front": "Tu amigo te dice: “Dime tu contraseña para poder jugar tu juego.”",
              "back": "“Mi contraseña es privada.”",
              "act": "No se la digas. Solo tus papás pueden saber tu contraseña.",
              "say": true,
              "alts": [
                "{who} te pide la contraseña de {account}.",
                "Un amigo te dice: “Los mejores amigos comparten sus contraseñas.”"
              ],
              "slots": {
                "who": [
                  "Un compañero de clase",
                  "Tu mejor amigo",
                  "Un niño mayor",
                  "Alguien en un juego"
                ],
                "account": [
                  "tu tableta",
                  "tu juego",
                  "tu correo"
                ]
              }
            },
            {
              "front": "Un niño de la escuela te ve escribir tu contraseña y te pregunta cuál es.",
              "back": "“Mi contraseña es privada.”",
              "act": "No se la digas. Solo tus papás pueden saber tu contraseña.",
              "say": true
            },
            {
              "front": "Tu amigo te toma una foto y dice: “¡La voy a publicar!”",
              "back": "“Por favor, pregúntame antes de publicar eso.”",
              "act": "Di qué está bien para ti. Cuéntale a un adulto si la publica de todos modos.",
              "say": true,
              "alts": [
                "{who} quiere publicar un video tuyo {doing}."
              ],
              "slots": {
                "who": [
                  "Tu primo",
                  "Una compañera de clase",
                  "Tu compañero de equipo"
                ],
                "doing": [
                  "cantando",
                  "cayéndote de la bici",
                  "bailando"
                ]
              }
            },
            {
              "front": "Un compañero te graba en el almuerzo y dice que lo va a subir a internet.",
              "back": "“Por favor, pregúntame antes de publicar eso.”",
              "act": "Di qué está bien para ti. Cuéntale a un adulto si lo sube de todos modos.",
              "say": true
            },
            {
              "front": "Quieres publicar una foto de tu amiga.",
              "back": "“¿Está bien si publico esto?”",
              "act": "Publícala solo si dice que sí.",
              "say": true,
              "alts": [
                "Tomaste una foto chistosa de {who} y quieres compartirla {where}."
              ],
              "slots": {
                "who": [
                  "tu hermano",
                  "tu amigo",
                  "tu prima",
                  "tu compañero de equipo"
                ],
                "where": [
                  "en el chat de la familia",
                  "en tu perfil del juego",
                  "con tu clase"
                ]
              }
            },
            {
              "front": "Quieres compartir un video de tu amigo haciendo un truco.",
              "back": "“¿Está bien si publico esto?”",
              "act": "Compártelo solo si dice que sí.",
              "say": true
            },
            {
              "front": "Tu hermano sigue leyendo tu diario.",
              "back": "“Por favor, dame un poco de privacidad.”",
              "act": "Pídele que pare. Cuéntale a un adulto si sigue pasando.",
              "say": true,
              "alts": [
                "{who} sigue entrando al baño mientras estás adentro.",
                "{who} lee los mensajes de tu tableta por encima de tu hombro."
              ],
              "slots": {
                "who": [
                  "Tu hermano",
                  "Tu hermana",
                  "Tu primo"
                ]
              }
            },
            {
              "front": "Una amiga en una pijamada trata de abrir la puerta del baño mientras te cambias.",
              "back": "“Por favor, dame un poco de privacidad.”",
              "act": "Pídele que pare. Cuéntale a un adulto si sigue pasando.",
              "say": true
            }
          ]
        },
        {
          "steps": [
            {
              "type": "narrative",
              "illustration": "privacy-uncomfortable",
              "kicker": "Paso 1",
              "text": "El amigo de Alex quiere publicar una foto de Alex, con el nombre de la escuela visible en el fondo, en una cuenta pública de redes sociales.",
              "cta": "story_next"
            },
            {
              "type": "decision",
              "illustration": "privacy-uncomfortable",
              "kicker": "¿Qué debería hacer Alex?",
              "text": "La foto se publicaría públicamente y muestra detalles identificables. ¿Cuál es la mejor opción?",
              "choices": [
                {
                  "text": "Dejar que la publique ya que es solo una foto.",
                  "correct": false,
                  "outcome": [
                    "Alex deja que el amigo publique la foto con el nombre de la escuela visible.",
                    "La publicación se comparte, y personas que Alex no conoce pueden ver exactamente a qué escuela va Alex.",
                    "Ahora desconocidos pueden saber dónde está Alex cada día de semana, y la publicación ya se copió tantas veces que no se puede borrar del todo."
                  ],
                  "feedback": "Una foto pública que muestra detalles identificables como el nombre de una escuela puede revelar más de lo que parece — vale la pena pedirle a tu amigo que revise primero o recorte esa parte."
                },
                {
                  "text": "Pedirle al amigo que consulte con Alex antes de publicar, y sugerir recortar o difuminar el nombre de la escuela si se llega a publicar.",
                  "correct": true,
                  "feedback": "Sí — pedir que te consulten primero, y tener cuidado con los detalles identificables en el fondo, es un buen hábito de privacidad."
                },
                {
                  "text": "Molestarse y no volver a hablarle nunca al amigo por una foto.",
                  "correct": false,
                  "outcome": [
                    "Alex se molesta y deja de hablarle al amigo por completo por la foto.",
                    "El amigo sigue mandando mensajes para preguntar qué pasa, y otros amigos empiezan a tomar partido.",
                    "Alex pierde una amistad, y el tema de la foto nunca se resuelve de verdad."
                  ],
                  "feedback": "Esa es una reacción extrema — una conversación calmada sobre preguntar primero y tener cuidado con los detalles identificables funciona mejor."
                }
              ]
            },
            {
              "type": "dialogue",
              "illustration": "privacy-uncomfortable",
              "lines": [
                {
                  "speaker": "Amigo",
                  "text": "¿Puedo publicar esta foto tuya?"
                },
                {
                  "speaker": "Alex",
                  "text": "Claro — solo muéstramela antes de publicarla, y tal vez recorta el nombre de la escuela."
                }
              ],
              "choices": [
                {
                  "text": "Alex debería haber dejado que el amigo la publicara sin preguntar.",
                  "correct": false,
                  "outcome": [
                    "Alex empieza a pensar que los amigos no necesitan preguntar antes de publicar.",
                    "La próxima vez, el amigo publica una foto donde se ve el letrero de la calle de Alex, sin consultar.",
                    "Los detalles identificables quedan públicos antes de que Alex sepa que la foto existe."
                  ],
                  "feedback": "Dejar que la publique sin revisar puede compartir detalles identificables sin querer."
                },
                {
                  "text": "Pedirle al amigo que consultara primero fue un buen hábito de privacidad.",
                  "correct": true,
                  "feedback": "Sí — consultar primero es exactamente el buen hábito de privacidad aquí."
                }
              ]
            },
            {
              "type": "narrative",
              "illustration": "privacy-safe",
              "kicker": "Paso 2",
              "text": "El amigo acepta siempre preguntar primero y recorta el nombre de la escuela de la foto antes de publicarla.",
              "cta": "story_next"
            },
            {
              "type": "decision",
              "illustration": "privacy-safe",
              "kicker": "Una pregunta más",
              "text": "¿Por qué cosas como el nombre de una escuela o el número de una casa en el fondo de una foto pública importan para la privacidad, aunque la foto en sí parezca inofensiva?",
              "choices": [
                {
                  "text": "Porque esos detalles pueden ayudar a un desconocido a descubrir dónde pasas tiempo, incluso sin querer compartir eso.",
                  "correct": true,
                  "feedback": "Exactamente — la privacidad no es solo sobre lo que dices directamente, también es sobre detalles que aparecen por accidente, como en el fondo de una foto."
                },
                {
                  "text": "Porque las fotos con cualquier fondo nunca deberían publicarse, por nadie.",
                  "correct": false,
                  "outcome": [
                    "Alex cree que ninguna foto con fondo debería publicarse nunca.",
                    "Alex empieza a rechazar todas las fotos — en cumpleaños, partidos y excursiones — y pide borrar fotos inofensivas.",
                    "Los amigos dejan de invitar a Alex a las fotos de grupo, y Alex no aparece en las fotos de la excursión."
                  ],
                  "feedback": "Eso es demasiado estricto — la preocupación específica son los detalles identificables como el nombre de una escuela o dirección, no los fondos en general."
                }
              ]
            },
            {
              "type": "dialogue",
              "illustration": "privacy-safe",
              "lines": [
                {
                  "speaker": "Amigo",
                  "text": "Recorté el nombre de la escuela como pediste."
                },
                {
                  "speaker": "Alex",
                  "text": "¿De verdad importa tanto un detalle del fondo?"
                }
              ],
              "choices": [
                {
                  "text": "Los detalles del fondo nunca revelan nada privado en realidad.",
                  "correct": false,
                  "outcome": [
                    "Alex decide que los detalles del fondo nunca revelan nada.",
                    "Alex publica una foto donde se ve claramente el número de su casa detrás.",
                    "Cualquiera que vea la publicación pública ahora puede saber dónde vive Alex."
                  ],
                  "feedback": "Sí pueden revelar algo — los detalles del fondo pueden mostrar información por accidente."
                },
                {
                  "text": "Los detalles del fondo pueden revelar cosas por accidente, aunque no se quiera compartirlas.",
                  "correct": true,
                  "feedback": "Exactamente correcto — por eso valió la pena recortarlo."
                }
              ],
              "replySpeaker": "Amigo"
            },
            {
              "type": "sequence",
              "illustration": "privacy-safe",
              "kicker": "¿Qué sigue?",
              "stepsSoFar": [
                "Un amigo quería publicar una foto de Alex con el nombre de la escuela visible en el fondo.",
                "Alex le pidió al amigo que consultara primero y recortara el nombre de la escuela.",
                "El amigo aceptó y recortó el nombre de la escuela antes de publicar."
              ],
              "text": "Otro amigo después dice que preocuparse por el nombre de una escuela en el fondo de una foto es exagerar. ¿Qué debería recordar Alex?",
              "choices": [
                {
                  "text": "Un detalle del fondo como el nombre de una escuela es demasiado pequeño para importar en la privacidad.",
                  "correct": false,
                  "outcome": [
                    "Alex decide que el nombre de una escuela en el fondo es demasiado pequeño para importar.",
                    "Alex deja de revisar las fotos antes de que se publiquen, y varias muestran la escuela y una calle cercana.",
                    "Poco a poco, desconocidos en línea pueden descubrir dónde pasa tiempo Alex, sin que Alex haya querido compartirlo."
                  ],
                  "feedback": "Eso es restarle importancia — un pequeño detalle del fondo todavía puede revelar información identificable."
                },
                {
                  "text": "Los detalles del fondo pueden revelar información identificable por accidente, incluso en una foto normal.",
                  "correct": true,
                  "feedback": "Exactamente — por eso valió la pena revisarlo y recortarlo."
                }
              ]
            }
          ],
          "recap": [
            "Pídeles a tus amigos que te consulten antes de publicar fotos tuyas públicamente.",
            "Los detalles identificables en el fondo (nombres de escuelas, direcciones) importan para la privacidad, incluso en una foto normal.",
            "Una conversación calmada sobre hábitos de privacidad es más efectiva que molestarse.",
            "La privacidad en línea incluye detalles que aparecen por accidente, no solo información que dices directamente.",
            "Una conversación calmada es lo que realmente ayuda a alguien a cambiar su hábito para siempre."
          ],
          "flashcards": [
            {
              "front": "Tu amigo quiere publicar una foto tuya, y en el fondo se ve el nombre de tu escuela.",
              "back": "“Por favor, recorta eso antes de publicar.”",
              "act": "Revisen la foto juntos antes de publicarla.",
              "say": true,
              "alts": [
                "Tu amigo quiere publicar en público una foto tuya donde se ve {detail}."
              ],
              "slots": {
                "detail": [
                  "el número de tu casa",
                  "el letrero de tu calle",
                  "el logo de tu escuela",
                  "la placa de tu carro",
                  "tu camiseta del equipo con el nombre de tu ciudad"
                ]
              }
            },
            {
              "front": "En el video de un compañero de equipo se ve tu dirección en un paquete detrás de ti.",
              "back": "“Por favor, recorta eso antes de publicar.”",
              "act": "Revisen el video juntos antes de publicarlo.",
              "say": true
            },
            {
              "front": "Un amigo publicó una foto tuya sin preguntarte.",
              "back": "“Por favor, borra eso. Yo no dije que sí.”",
              "act": "Si no lo hace, usa el botón de reportar y cuéntale a un adulto de confianza.",
              "say": true,
              "alts": [
                "{who} publicó {thing} sin preguntarte primero."
              ],
              "slots": {
                "who": [
                  "Tu primo",
                  "Una compañera de clase",
                  "Un compañero de equipo",
                  "Tu amiga"
                ],
                "thing": [
                  "una foto tuya",
                  "un video tuyo",
                  "una captura de tus mensajes privados"
                ]
              }
            },
            {
              "front": "Alguien te etiquetó en una publicación que muestra dónde vives.",
              "back": "“Por favor, borra eso. Yo no dije que sí.”",
              "act": "Si no lo hace, usa el botón de reportar y cuéntale a un adulto de confianza.",
              "say": true
            },
            {
              "front": "Quieres publicar una foto de grupo de la fiesta.",
              "back": "“¿Está bien si publico esto y te etiqueto?”",
              "act": "Publica o etiqueta solo a quienes digan que sí.",
              "say": true,
              "alts": [
                "Quieres publicar un video de {who} {doing}."
              ],
              "slots": {
                "who": [
                  "tu amigo",
                  "tu compañera de equipo",
                  "tu compañero de laboratorio"
                ],
                "doing": [
                  "bailando",
                  "cantando en el carro",
                  "haciendo un truco en patineta"
                ]
              }
            },
            {
              "front": "Tomaste una foto chistosa de tu amiga en el almuerzo y quieres compartirla.",
              "back": "“¿Está bien si publico esto y te etiqueto?”",
              "act": "Compártela solo si dice que sí.",
              "say": true
            },
            {
              "front": "Una aplicación nueva pregunta: “¿Compartir tu ubicación con amigos?”",
              "back": "“Mantengo mi ubicación apagada.”",
              "act": "Déjala apagada, o compártela solo con tus papás.",
              "say": true,
              "alts": [
                "{who} te pide que actives tu ubicación para ver dónde estás.",
                {
                  "front": "Quieres hacer un video en vivo desde {place}.",
                  "act": "Publícalo después, cuando ya te hayas ido, y sin tu ubicación."
                }
              ],
              "slots": {
                "who": [
                  "Un amigo de la escuela",
                  "Alguien que conociste en internet",
                  "Un chat de grupo"
                ],
                "place": [
                  "tu casa",
                  "tu parada del autobús",
                  "el parque al que vas todos los días"
                ]
              }
            },
            {
              "front": "Una aplicación de fotos quiere agregar tu ubicación a cada publicación.",
              "back": "“Mantengo mi ubicación apagada.”",
              "act": "Déjala apagada, o compártela solo con tus papás.",
              "say": true
            },
            {
              "front": "Tu amigo te dice: “Si confías en mí, me vas a dar tu contraseña.”",
              "back": "“Mi contraseña no se comparte.”",
              "act": "No la compartas. Solo tus papás pueden saberla.",
              "say": true,
              "alts": [
                "{who} te pide la contraseña de {account}.",
                {
                  "front": "Te enteras de que un amigo vio tu contraseña.",
                  "act": "Cambia tu contraseña hoy."
                }
              ],
              "slots": {
                "who": [
                  "La persona con quien sales",
                  "Un amigo cercano",
                  "Una compañera de equipo"
                ],
                "account": [
                  "tu teléfono",
                  "tus redes sociales",
                  "tu correo"
                ]
              }
            },
            {
              "front": "Alguien se ofrece a “arreglar” tu cuenta si le das tu contraseña.",
              "back": "“Mi contraseña no se comparte.”",
              "act": "Di que no. Pídeles ayuda a tus papás.",
              "say": true
            }
          ]
        }
      ]
    },
    "flashcards": [
      {
        "front": "¿Está bien pedirle a alguien que toque la puerta antes de entrar mientras te cambias?",
        "back": "Sí — eso es algo normal y saludable de pedir."
      },
      {
        "front": "Un amigo de un juego en línea te pide tu dirección y escuela. ¿Qué debes hacer?",
        "back": "Decir que no compartes eso en línea, y contarle a un adulto de confianza."
      },
      {
        "front": "¿Qué tipo de detalles deben mantenerse privados en línea?",
        "back": "Tu dirección, nombre completo, nombre de la escuela, y número de teléfono."
      },
      {
        "front": "¿Por qué debería un amigo preguntar antes de publicar tu foto públicamente?",
        "back": "Para que ambos puedan revisar detalles privados, como el nombre de una escuela en el fondo."
      },
      {
        "front": "¿Pueden los detalles del fondo de una foto revelar información privada?",
        "back": "Sí — cosas como el nombre de una escuela o dirección pueden aparecer por accidente."
      },
      {
        "front": "¿La privacidad solo aplica a los desconocidos?",
        "back": "No — también aplica a familiares y amigos."
      }
    ],
    "video": {
      "youtubeId": "MjPpG2e71Ec",
      "title": "Entender la privacidad",
      "checkpoints": [
        {
          "time": 20,
          "question": "Alguien intenta entrar mientras el personaje se está cambiando. ¿Qué debería decir el personaje?",
          "choices": [
            {
              "text": "Pedirle que toque la puerta y espere.",
              "correct": true
            },
            {
              "text": "Dejarlo entrar de todos modos.",
              "correct": false
            }
          ]
        },
        {
          "time": 55,
          "question": "Un amigo de un juego en línea pide la dirección de casa del personaje. ¿Qué debería hacer?",
          "choices": [
            {
              "text": "Decir que no y contarle a un adulto de confianza.",
              "correct": true
            },
            {
              "text": "Compartirla ya que es un amigo.",
              "correct": false
            }
          ]
        }
      ]
    }
  }
};
})();
