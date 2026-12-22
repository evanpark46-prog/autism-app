/* GENERATED FILE -- do not hand-edit. Edit js/data.js, then run:
     node tools/build-content.js */
(function(){
  TOPIC_CONTENT['cyberbullying-safety'] = {
  "en": {
    "title": "Cyberbullying",
    "tagline": "Recognizing online meanness and knowing how to respond.",
    "practicePrompt": "This week, practice showing a grown-up a screenshot of something mean, instead of responding to it.",
    "story": {
      "levels": [
        {
          "steps": [
            {
              "type": "narrative",
              "illustration": "cyberbully-uncomfortable",
              "kicker": "Step 1",
              "text": "Someone sends Alex a mean message in a game chat, saying unkind things about how Alex plays.",
              "cta": "story_next"
            },
            {
              "type": "decision",
              "illustration": "cyberbully-uncomfortable",
              "kicker": "What should Alex do?",
              "text": "A message made Alex feel bad. What’s the safest choice?",
              "choices": [
                {
                  "text": "Send an even meaner message back.",
                  "correct": false,
                  "outcome": [
                    "Alex types a meaner message back.",
                    "The player gets mad and sends more mean words.",
                    "Now there are even more mean messages on the screen."
                  ],
                  "feedback": "Sending something mean back usually makes things worse — it’s better to show a grown-up instead."
                },
                {
                  "text": "Show a grown-up the message and stop playing with that person.",
                  "correct": true,
                  "feedback": "Yes! Showing a grown-up and stepping away from that person is exactly the right response."
                }
              ]
            },
            {
              "type": "dialogue",
              "illustration": "cyberbully-uncomfortable",
              "lines": [
                {
                  "speaker": "Mean player",
                  "text": "You’re terrible at this game, ha."
                },
                {
                  "speaker": "Alex",
                  "text": "I’m showing this to my parent and I’m done playing with you."
                }
              ],
              "choices": [
                {
                  "text": "Alex should have sent an even meaner message back.",
                  "correct": false,
                  "outcome": [
                    "Alex sends a meaner message next time.",
                    "The mean player sends even more mean messages.",
                    "No grown-up knows, so nobody can help make it stop."
                  ],
                  "feedback": "Sending something mean back usually makes the situation worse."
                },
                {
                  "text": "Showing a grown-up and stepping away was exactly right.",
                  "correct": true,
                  "feedback": "Yes — that’s exactly the right response."
                }
              ]
            },
            {
              "type": "narrative",
              "illustration": "cyberbully-help",
              "kicker": "Step 2",
              "text": "The grown-up helps Alex block the person and explains that being mean online is never okay.",
              "cta": "story_next"
            },
            {
              "type": "decision",
              "illustration": "cyberbully-help",
              "kicker": "One more check",
              "text": "Is being mean to someone online different from being mean in person?",
              "choices": [
                {
                  "text": "No — it still hurts feelings and is never okay, even through a screen.",
                  "correct": true,
                  "feedback": "Exactly right. Mean words hurt whether they’re said in person or typed online."
                },
                {
                  "text": "Yes — online meanness doesn’t really count or matter.",
                  "correct": false,
                  "outcome": [
                    "Alex thinks online meanness doesn’t count.",
                    "Alex types something mean to another player.",
                    "That player stops playing and leaves the game."
                  ],
                  "feedback": "That’s not true — online meanness is just as real and hurtful as in-person meanness."
                }
              ]
            },
            {
              "type": "dialogue",
              "illustration": "cyberbully-help",
              "lines": [
                {
                  "speaker": "Grown-up",
                  "text": "I’m glad you showed me instead of responding."
                },
                {
                  "speaker": "Alex",
                  "text": "Does online meanness really count the same as in person?"
                }
              ],
              "choices": [
                {
                  "text": "Online meanness doesn’t really count or matter.",
                  "correct": false,
                  "outcome": [
                    "Alex thinks online meanness doesn’t matter.",
                    "Alex keeps reading mean messages and tells no one.",
                    "The mean messages keep coming, and no grown-up knows."
                  ],
                  "feedback": "That’s not true — it hurts just as much as in-person meanness."
                },
                {
                  "text": "It hurts just as much and is never okay, even through a screen.",
                  "correct": true,
                  "feedback": "Exactly right — mean words hurt regardless of how they’re delivered."
                }
              ],
              "replySpeaker": "Grown-up"
            },
            {
              "type": "decision",
              "illustration": "cyberbully-help",
              "kicker": "One more check",
              "text": "Later, Alex sees a mean message about a friend in the game chat. What should Alex do?",
              "choices": [
                {
                  "text": "Send a mean message to that player.",
                  "correct": false,
                  "outcome": [
                    "Alex types a mean message.",
                    "The other player types more mean things.",
                    "Now the chat is full of mean words."
                  ],
                  "feedback": "Mean messages back make it worse. Show a grown-up so they can help."
                },
                {
                  "text": "Show a grown-up the message.",
                  "correct": true,
                  "feedback": "Yes — when you see a mean message, show a grown-up."
                }
              ]
            },
            {
              "type": "matching",
              "illustration": "cyberbully-help",
              "kicker": "Match them up!",
              "text": "Tap an idea on the left, then tap what it means on the right.",
              "pairs": [
                {
                  "left": "Showing a grown-up",
                  "right": "Gets help to make it stop"
                },
                {
                  "left": "Sending a mean message back",
                  "right": "Usually makes things worse"
                },
                {
                  "left": "Mean words online",
                  "right": "Hurt just as much as mean words in person"
                }
              ]
            }
          ],
          "recap": [
            "Mean messages online hurt just as much as mean words in person.",
            "Don’t send mean messages back — show a grown-up instead.",
            "You can block or step away from someone who is mean online.",
            "Being mean online is never okay.",
            "Sending a mean message back usually makes things worse, not better."
          ],
          "flashcards": [
            {
              "front": "Someone in a game chat says, “You play so bad!”",
              "back": "“Someone was mean to me.”",
              "act": "Show your grown-up the message.",
              "say": true,
              "alts": [
                "In {game}, a player calls you {word}.",
                "Someone sends you a mean face in a game."
              ],
              "slots": {
                "game": [
                  "your racing game",
                  "your building game",
                  "your animal game"
                ],
                "word": [
                  "a mean name",
                  "a baby",
                  "a loser"
                ]
              }
            },
            {
              "front": "A player types, “Nobody likes you.”",
              "back": "“Someone was mean to me.”",
              "act": "Show your grown-up the message.",
              "say": true
            },
            {
              "front": "Someone in a video game laughs at how you play.",
              "back": "“Someone was mean to me.”",
              "act": "Show your grown-up the game.",
              "say": true
            },
            {
              "front": "Someone sends you a mean message, and you feel mad.",
              "back": "“I won’t be mean back.”",
              "act": "Don’t type back. Get your grown-up.",
              "say": true,
              "alts": [
                "A player says, “{line}” You want to say something mean back."
              ],
              "slots": {
                "line": [
                  "You’re a baby!",
                  "Your drawing is ugly.",
                  "You can’t play with us."
                ]
              }
            },
            {
              "front": "You want to type mean words to a player who was mean to you.",
              "back": "“I won’t be mean back.”",
              "act": "Don’t type back. Get your grown-up.",
              "say": true
            },
            {
              "front": "A friend says, “Let’s type mean words to that kid in the game.”",
              "back": "“No. That’s mean.”",
              "act": "Don’t send it. Tell a grown-up.",
              "say": true,
              "alts": [
                "A friend wants to send {thing} to another kid.",
                {
                  "front": "A friend wants to post a funny picture of a kid so everyone can laugh at them.",
                  "act": "Don’t help. Tell a grown-up."
                }
              ],
              "slots": {
                "thing": [
                  "a mean picture",
                  "a mean message",
                  "a mean face"
                ]
              }
            },
            {
              "front": "A kid in your class wants to leave a mean comment on a friend’s video.",
              "back": "“No. That’s mean.”",
              "act": "Don’t help. Tell a grown-up.",
              "say": true
            },
            {
              "front": "The same player sends you mean messages again.",
              "back": "“Please help me block them.”",
              "act": "Let your grown-up help you block that player.",
              "say": true,
              "alts": [
                "A player in {game} keeps saying mean things to you.",
                "Someone keeps sending you mean pictures."
              ],
              "slots": {
                "game": [
                  "your racing game",
                  "your building game",
                  "your animal game"
                ]
              }
            },
            {
              "front": "A player won’t stop being mean, even after you stopped playing with them.",
              "back": "“Please help me block them.”",
              "act": "Let your grown-up help you block that player.",
              "say": true
            }
          ]
        },
        {
          "steps": [
            {
              "type": "narrative",
              "illustration": "cyberbully-uncomfortable",
              "kicker": "Step 1",
              "text": "A group chat starts making fun of a photo Alex posted, with several classmates adding mean comments.",
              "cta": "story_next"
            },
            {
              "type": "decision",
              "illustration": "cyberbully-uncomfortable",
              "kicker": "What should Alex do?",
              "text": "Multiple people are piling on with mean comments. What’s the best choice?",
              "choices": [
                {
                  "text": "Delete the app and never go online again.",
                  "correct": false,
                  "outcome": [
                    "Alex deletes the app and stays offline.",
                    "Alex can’t talk with friends or play favorite games anymore.",
                    "The mean comments are still there, and no adult knows about them."
                  ],
                  "feedback": "That’s a bigger step than needed — the goal is dealing with this specific situation, not avoiding being online forever."
                },
                {
                  "text": "Save or screenshot the messages, leave the chat, and tell a trusted adult.",
                  "correct": true,
                  "feedback": "Yes — saving evidence, stepping away from the chat, and telling a trusted adult is exactly the right response."
                },
                {
                  "text": "Try to defend the photo by arguing with everyone in the chat.",
                  "correct": false,
                  "outcome": [
                    "Alex starts arguing with everyone in the group chat.",
                    "More classmates join in and the mean comments get worse.",
                    "Classmates screenshot Alex’s angry replies, and the pile-on keeps growing."
                  ],
                  "feedback": "Arguing back in the moment often makes a pile-on worse — it’s more effective to step away and get a trusted adult involved."
                }
              ]
            },
            {
              "type": "dialogue",
              "illustration": "cyberbully-uncomfortable",
              "lines": [
                {
                  "speaker": "Friend",
                  "text": "Everyone’s piling on in the chat about your photo!"
                },
                {
                  "speaker": "Alex",
                  "text": "I’m taking screenshots, leaving the chat, and telling my mom."
                }
              ],
              "choices": [
                {
                  "text": "Alex should try to defend the photo by arguing with everyone.",
                  "correct": false,
                  "outcome": [
                    "Alex goes back into the chat to argue with everyone.",
                    "The classmates make even more jokes about Alex’s replies.",
                    "Now there are more mean messages, and Alex’s replies get shared around."
                  ],
                  "feedback": "Arguing back usually makes a pile-on worse — leaving and telling a trusted adult was right."
                },
                {
                  "text": "Saving screenshots and leaving the chat was the right move.",
                  "correct": true,
                  "feedback": "Yes — that’s exactly the right response to a pile-on."
                }
              ]
            },
            {
              "type": "narrative",
              "illustration": "cyberbully-help",
              "kicker": "Step 2",
              "text": "Alex shows Mom the screenshots. Mom contacts the school, and the group chat situation gets addressed.",
              "cta": "story_next"
            },
            {
              "type": "decision",
              "illustration": "cyberbully-help",
              "kicker": "One more check",
              "text": "Why is it helpful to save screenshots or evidence of cyberbullying before leaving a chat or blocking someone?",
              "choices": [
                {
                  "text": "Because it helps a trusted adult understand exactly what happened and can be used to address it properly.",
                  "correct": true,
                  "feedback": "Exactly — evidence like screenshots helps trusted adults take the right action, especially with a school or app."
                },
                {
                  "text": "Because you’ll need it to argue back later.",
                  "correct": false,
                  "outcome": [
                    "Alex saves the screenshots to argue back later.",
                    "Alex sends them to the group chat and starts a new fight.",
                    "The chat gets meaner, and no trusted adult knows what happened."
                  ],
                  "feedback": "The point isn’t to argue back — it’s to give a trusted adult clear evidence of what happened so they can help."
                }
              ]
            },
            {
              "type": "dialogue",
              "illustration": "cyberbully-help",
              "lines": [
                {
                  "speaker": "Mom",
                  "text": "These screenshots really help me understand what happened."
                },
                {
                  "speaker": "Alex",
                  "text": "Why couldn’t I just tell you what happened without screenshots?"
                }
              ],
              "choices": [
                {
                  "text": "Screenshots are only useful for arguing back later.",
                  "correct": false,
                  "outcome": [
                    "Alex thinks screenshots are only for arguing back.",
                    "Alex deletes them and tries to explain the chat from memory.",
                    "Mom can’t see what was said, so it is harder for her to help."
                  ],
                  "feedback": "That’s not the purpose — screenshots help a trusted adult see exactly what happened."
                },
                {
                  "text": "Screenshots help a trusted adult understand exactly what happened.",
                  "correct": true,
                  "feedback": "Exactly right — clear evidence helps them take the right action."
                }
              ],
              "replySpeaker": "Mom"
            },
            {
              "type": "decision",
              "illustration": "cyberbully-uncomfortable",
              "kicker": "One more check",
              "text": "A few days later, a classmate sends Alex a silly photo of another kid and writes, “Share this so everyone can laugh!” What is the best choice?",
              "choices": [
                {
                  "text": "Share it with the group chat, because everyone else is sharing it.",
                  "correct": false,
                  "outcome": [
                    "Alex shares the photo.",
                    "More classmates add mean comments.",
                    "The other kid feels the same hurt Alex felt."
                  ],
                  "feedback": "Sharing a photo to make fun of someone is cyberbullying. Don’t share it, and tell a trusted adult."
                },
                {
                  "text": "Write a mean comment about the photo, then delete it later.",
                  "correct": false,
                  "outcome": [
                    "Alex writes a mean comment.",
                    "Other people see it before it is deleted.",
                    "Some of them take screenshots of it."
                  ],
                  "feedback": "Mean comments can be seen and saved fast, even if you delete them. Don’t share or comment, and tell a trusted adult."
                },
                {
                  "text": "Don’t share it. Write back, “No, that’s mean,” and tell a trusted adult.",
                  "correct": true,
                  "feedback": "Yes — not sharing, saying no, and telling a trusted adult helps stop a pile-on before it starts."
                }
              ]
            },
            {
              "type": "matching",
              "illustration": "cyberbully-help",
              "kicker": "Match them up!",
              "text": "Tap an idea on the left, then tap what it means on the right.",
              "pairs": [
                {
                  "left": "Arguing back in a pile-on",
                  "right": "Tends to escalate the conflict instead of ending it"
                },
                {
                  "left": "Saving screenshots",
                  "right": "Helps a trusted adult understand exactly what happened"
                },
                {
                  "left": "Leaving the chat",
                  "right": "A smart first step in a pile-on"
                }
              ]
            }
          ],
          "recap": [
            "When several people pile on with mean comments, save screenshots before leaving the chat.",
            "Tell a trusted adult and show them the evidence.",
            "Arguing back in the chat usually makes a pile-on worse.",
            "Screenshots help trusted adults understand and address the situation.",
            "Arguing back tends to escalate a pile-on instead of ending it."
          ],
          "flashcards": [
            {
              "front": "A group chat starts making fun of a photo you posted.",
              "back": "“Screenshot first, then leave.”",
              "act": "Take a screenshot, leave the chat, and tell a trusted adult.",
              "say": true,
              "alts": [
                "Kids in a group chat make fun of your {thing}.",
                "Someone posts a mean joke about you in the class chat."
              ],
              "slots": {
                "thing": [
                  "drawing",
                  "video",
                  "haircut",
                  "voice message"
                ]
              }
            },
            {
              "front": "Several classmates leave mean comments under your video.",
              "back": "“Screenshot first, then leave.”",
              "act": "Take a screenshot, leave the chat, and tell a trusted adult.",
              "say": true
            },
            {
              "front": "You took screenshots of a mean group chat. Now you see a trusted adult.",
              "back": "“Kids are being mean to me online. Can you help?”",
              "act": "Show the screenshots and tell what happened.",
              "say": true,
              "alts": [
                "Someone keeps sending you mean messages {where}.",
                "A classmate posted a mean comment about you, and now you feel sad."
              ],
              "slots": {
                "where": [
                  "in a game",
                  "in the class chat",
                  "on a video app"
                ]
              }
            },
            {
              "front": "Kids in a game keep kicking you out and calling you names.",
              "back": "“Kids are being mean to me online. Can you help?”",
              "act": "Show a trusted adult the messages and tell what happened.",
              "say": true
            },
            {
              "front": "Someone in the chat writes, “Come on, say something back!”",
              "back": "“I’m not going to argue online.”",
              "act": "Don’t reply. Leave the chat and tell a trusted adult.",
              "say": true,
              "alts": [
                "You want to type a long, angry message to {who}.",
                "Someone writes, “{line}” Then they wait for you to answer."
              ],
              "slots": {
                "who": [
                  "someone in the group chat",
                  "the player who teased you",
                  "a classmate who posted about you"
                ],
                "line": [
                  "Prove it!",
                  "You’re too scared to answer.",
                  "Everyone is laughing at you."
                ]
              }
            },
            {
              "front": "You feel angry and want to defend your photo to everyone in the chat.",
              "back": "“I’m not going to argue online.”",
              "act": "Don’t reply. Leave the chat and tell a trusted adult.",
              "say": true
            },
            {
              "front": "Kids in a group chat are making fun of a classmate.",
              "back": "“Are you okay? I’m sorry they said that.”",
              "act": "Tell a trusted adult about the chat, too.",
              "say": true,
              "alts": [
                "You see mean comments under {who}’s video.",
                "A classmate looks sad after kids made fun of them online."
              ],
              "slots": {
                "who": [
                  "a friend",
                  "a classmate",
                  "your cousin"
                ]
              }
            },
            {
              "front": "A new kid got left out of the class chat and called names.",
              "back": "“Are you okay? I’m sorry they said that.”",
              "act": "Tell a trusted adult about the chat, too.",
              "say": true
            },
            {
              "front": "Someone sends you an embarrassing photo of a classmate and says, “Pass it on!”",
              "back": "“I won’t share that.”",
              "act": "Don’t forward it. Tell a trusted adult.",
              "say": true,
              "alts": [
                "A friend asks you to share {thing}.",
                "Someone says, “Like this post so it gets more views!” The post makes fun of a kid."
              ],
              "slots": {
                "thing": [
                  "a mean meme about a classmate",
                  "a video of a kid falling down",
                  "a rumor about a classmate"
                ]
              }
            },
            {
              "front": "A group chat asks everyone to repost a mean joke about a kid.",
              "back": "“I won’t share that.”",
              "act": "Don’t share it. Tell a trusted adult.",
              "say": true
            }
          ]
        },
        {
          "steps": [
            {
              "type": "narrative",
              "illustration": "cyberbully-uncomfortable",
              "kicker": "Step 1",
              "text": "Alex discovers that a fake account has been created using Alex’s name and photos, posting embarrassing made-up messages that other classmates have started seeing and reacting to.",
              "cta": "story_next"
            },
            {
              "type": "decision",
              "illustration": "cyberbully-uncomfortable",
              "kicker": "What should Alex do?",
              "text": "This is impersonation, not just mean comments. What’s the safest, most effective choice?",
              "choices": [
                {
                  "text": "Create a fake account back to embarrass whoever did this.",
                  "correct": false,
                  "outcome": [
                    "Alex makes a fake account to embarrass whoever made the first one.",
                    "The other person gets angry and posts even more embarrassing things as Alex.",
                    "Now there are two fake accounts, and Alex could get in trouble too."
                  ],
                  "feedback": "Retaliating with another fake account usually escalates things and can create more problems — reporting the account and involving trusted adults is more effective."
                },
                {
                  "text": "Take screenshots of the fake account, report it to the platform, and tell a trusted adult (and possibly the school) right away.",
                  "correct": true,
                  "feedback": "Yes — documenting it, reporting it to the platform, and involving a trusted adult (and the school, since classmates are seeing it) is exactly the right response."
                },
                {
                  "text": "Ignore it completely and hope classmates figure out it’s fake on their own.",
                  "correct": false,
                  "outcome": [
                    "Alex ignores the fake account and hopes classmates will figure it out.",
                    "More classmates see the made-up posts, and some start believing them.",
                    "The embarrassing posts keep spreading, and no adult knows it’s happening."
                  ],
                  "feedback": "Ignoring it lets false, embarrassing content keep spreading — reporting it and getting help addresses the problem directly."
                }
              ]
            },
            {
              "type": "dialogue",
              "illustration": "cyberbully-uncomfortable",
              "lines": [
                {
                  "speaker": "Alex",
                  "text": "Someone made a fake account with my name and photos!"
                },
                {
                  "speaker": "Mom",
                  "text": "Let’s screenshot it and report it right away."
                }
              ],
              "choices": [
                {
                  "text": "Alex should create a fake account back to embarrass them.",
                  "correct": false,
                  "outcome": [
                    "Alex makes a fake account to embarrass the person back.",
                    "The school finds out, and Alex is now part of the problem too.",
                    "Instead of being the one who was hurt, Alex has to explain what Alex did."
                  ],
                  "feedback": "Retaliating usually escalates things — screenshotting and reporting was the better response."
                },
                {
                  "text": "Screenshotting and reporting the account was the right response.",
                  "correct": true,
                  "feedback": "Yes — that’s exactly the right response to impersonation."
                }
              ]
            },
            {
              "type": "narrative",
              "illustration": "cyberbully-help",
              "kicker": "Step 2",
              "text": "Alex’s mom helps report the fake account to the platform and contacts the school. The account gets taken down, and the school addresses it with students.",
              "cta": "story_next"
            },
            {
              "type": "decision",
              "illustration": "cyberbully-help",
              "kicker": "One more check",
              "text": "Why does impersonation (a fake account pretending to be you) often need both a platform report AND telling a trusted adult, rather than just one or the other?",
              "choices": [
                {
                  "text": "Because the platform can remove the account, but a trusted adult can help address the real-world impact, like classmates seeing it.",
                  "correct": true,
                  "feedback": "Exactly — those are two different problems (the account existing, and people having seen it) that need two different kinds of help."
                },
                {
                  "text": "Because reporting to the platform alone always fixes everything immediately.",
                  "correct": false,
                  "outcome": [
                    "Alex believes reporting to the platform fixes everything immediately.",
                    "The account is gone, but classmates still remember the posts and keep joking about them.",
                    "No adult at school knows, so the teasing keeps going and Alex has to handle it alone."
                  ],
                  "feedback": "Reporting helps remove the account, but it doesn’t undo classmates having already seen it — that’s why telling a trusted adult matters too."
                }
              ]
            },
            {
              "type": "dialogue",
              "illustration": "cyberbully-help",
              "lines": [
                {
                  "speaker": "Mom",
                  "text": "The platform removed the fake account."
                },
                {
                  "speaker": "Alex",
                  "text": "Does that mean everything’s fixed now?"
                }
              ],
              "choices": [
                {
                  "text": "Yes, reporting to the platform alone fixes everything immediately.",
                  "correct": false,
                  "outcome": [
                    "Alex decides the platform report fixed everything and doesn’t tell the school.",
                    "At school, classmates still talk about the fake posts they saw.",
                    "The teasing goes on for days, and no teacher knows why it’s happening."
                  ],
                  "feedback": "It doesn’t undo classmates already having seen it — the school still needed to be involved."
                },
                {
                  "text": "The school still needs to know since classmates already saw it.",
                  "correct": true,
                  "feedback": "Exactly right — that’s the other half of addressing this properly."
                }
              ],
              "replySpeaker": "Mom"
            },
            {
              "type": "sequence",
              "illustration": "cyberbully-help",
              "kicker": "What comes next?",
              "stepsSoFar": [
                "Alex discovered a fake account impersonating them with embarrassing made-up messages.",
                "Alex told Mom, and together they took screenshots of the account.",
                "They reported the account to the platform, and Mom contacted the school."
              ],
              "text": "A friend later says reporting to the platform alone should have been enough. What should Alex remember?",
              "choices": [
                {
                  "text": "Reporting to the platform alone always fixes everything, including what classmates already saw.",
                  "correct": false,
                  "outcome": [
                    "Alex agrees that reporting to the platform alone was enough.",
                    "Next time, Alex only reports and doesn’t tell a trusted adult.",
                    "Classmates who already saw the posts keep believing them, and nobody helps fix that."
                  ],
                  "feedback": "Reporting helps remove the account, but it doesn’t undo classmates having already seen it."
                },
                {
                  "text": "The platform removes the account, but a trusted adult is needed to address the real-world impact, like classmates having seen it.",
                  "correct": true,
                  "feedback": "Exactly — those are two separate problems, each needing its own kind of help."
                }
              ]
            }
          ],
          "recap": [
            "Impersonation (a fake account using your name/photos) is a serious form of cyberbullying.",
            "Screenshot it, report it to the platform, and tell a trusted adult and possibly the school.",
            "Creating a fake account back to retaliate usually makes things worse.",
            "Reporting to the platform and telling a trusted adult solve two different parts of the problem.",
            "The platform removes the account; a trusted adult addresses the real-world impact of people having seen it."
          ],
          "flashcards": [
            {
              "front": "A classmate asks why you posted something embarrassing, but a fake account posted it.",
              "back": "“That account isn’t me. I’m reporting it.”",
              "act": "Screenshot the fake account, report it, and tell a trusted adult.",
              "say": true,
              "alts": [
                "A friend sends you a link to a fake account with your {thing}.",
                "Someone made a fake profile pretending to be you, and it is messaging {who}."
              ],
              "slots": {
                "thing": [
                  "name and photos",
                  "school picture",
                  "name and made-up posts"
                ],
                "who": [
                  "your classmates",
                  "your teammates",
                  "your friends"
                ]
              }
            },
            {
              "front": "People are reacting to posts from an account that uses your name and photo.",
              "back": "“That account isn’t me. I’m reporting it.”",
              "act": "Screenshot the fake account, report it, and tell a trusted adult.",
              "say": true
            },
            {
              "front": "A fake account using your name is posting made-up messages. You go to the school counselor.",
              "back": "“I need your help. Here are the screenshots.”",
              "act": "Show everything and explain what happened.",
              "say": true,
              "alts": [
                "You go to talk to a teacher about {thing}.",
                {
                  "front": "Someone posted an edited photo of you, and classmates are sharing it. You go to a trusted adult.",
                  "act": "Show the screenshots and report the post."
                }
              ],
              "slots": {
                "thing": [
                  "a rumor in the class group chat",
                  "mean comments that won’t stop",
                  "a fake account pretending to be you"
                ]
              }
            },
            {
              "front": "A group chat has posted about you every night for a week. You go to a trusted adult.",
              "back": "“I need your help. Here are the screenshots.”",
              "act": "Show everything and explain what happened.",
              "say": true
            },
            {
              "front": "You want to make a fake account to embarrass whoever made one of you.",
              "back": "“I won’t get revenge. I’ll report it.”",
              "act": "Don’t post anything. Report the account and tell a trusted adult.",
              "say": true,
              "alts": [
                "You know a secret about {who}, and you want to post it because they were mean to you.",
                "A friend says, “Let’s make a meme about them so they know how it feels.”"
              ],
              "slots": {
                "who": [
                  "the person who made the fake account",
                  "the kid who posted about you",
                  "the classmate who started the rumor"
                ]
              }
            },
            {
              "front": "You feel very angry and want to send a threatening message to the person bullying you.",
              "back": "“I won’t get revenge. I’ll report it.”",
              "act": "Don’t send it. Report the bullying and tell a trusted adult.",
              "say": true
            },
            {
              "front": "A classmate posted a video of you crying without asking.",
              "back": "“Please delete that post now.”",
              "act": "If they don’t delete it, report it and tell a trusted adult.",
              "say": true,
              "alts": [
                "Someone posted {thing} of you to make others laugh.",
                "A friend shared a screenshot of your private message with the whole class."
              ],
              "slots": {
                "thing": [
                  "an edited picture",
                  "an embarrassing video",
                  "a meme"
                ]
              }
            },
            {
              "front": "Someone posted something mean about you on the team page.",
              "back": "“Please delete that post now.”",
              "act": "If they don’t delete it, report it and tell a trusted adult.",
              "say": true
            },
            {
              "front": "A group chat is sharing a rumor about a classmate.",
              "back": "“That’s not okay. I won’t share it.”",
              "act": "Leave the chat, report the posts, and check on that person.",
              "say": true,
              "alts": [
                "Someone in your chat posts {thing} and asks everyone to share it.",
                {
                  "front": "Friends dare you to leave a mean comment on a classmate’s post.",
                  "act": "Don’t post. Tell a trusted adult if it keeps happening."
                }
              ],
              "slots": {
                "thing": [
                  "a video making fun of a new student",
                  "a meme about a classmate",
                  "a fake rumor about a teammate"
                ]
              }
            },
            {
              "front": "Your friend sends you a fake account that makes fun of a student at your school.",
              "back": "“That’s not okay. I won’t share it.”",
              "act": "Report the account and tell a trusted adult.",
              "say": true
            }
          ]
        }
      ]
    },
    "flashcards": [
      {
        "front": "Someone sends a mean message in a game chat. What should you do?",
        "back": "Show a grown-up and step away from that person."
      },
      {
        "front": "Is being mean online different from being mean in person?",
        "back": "No — it hurts just as much and is never okay."
      },
      {
        "front": "A group chat piles on with mean comments about your photo. What should you do first?",
        "back": "Save screenshots, then leave the chat and tell a trusted adult."
      },
      {
        "front": "Why save screenshots before leaving a mean chat?",
        "back": "So a trusted adult can see exactly what happened."
      },
      {
        "front": "What is impersonation online?",
        "back": "Someone creating a fake account pretending to be you."
      },
      {
        "front": "What should you do about an impersonating fake account?",
        "back": "Screenshot it, report it to the platform, and tell a trusted adult."
      }
    ],
    "video": {
      "youtubeId": "VBOiF4ius6A",
      "title": "Understanding cyberbullying",
      "checkpoints": [
        {
          "time": 25,
          "question": "Someone sends a mean message in a game chat. What should the character do?",
          "choices": [
            {
              "text": "Show a grown-up and step away.",
              "correct": true
            },
            {
              "text": "Send a meaner message back.",
              "correct": false
            }
          ]
        },
        {
          "time": 60,
          "question": "A group chat piles on with mean comments. What should the character do?",
          "choices": [
            {
              "text": "Save screenshots and tell a trusted adult.",
              "correct": true
            },
            {
              "text": "Argue back in the chat.",
              "correct": false
            }
          ]
        },
        {
          "time": 160,
          "question": "Someone makes a fake account pretending to be the character. What should they do?",
          "choices": [
            {
              "text": "Take a screenshot, report it, and tell a trusted adult.",
              "correct": true
            },
            {
              "text": "Make a fake account back to get even.",
              "correct": false
            }
          ]
        },
        {
          "time": 260,
          "question": "A friend says online meanness “doesn’t really count.” Is that true?",
          "choices": [
            {
              "text": "No — being mean online can hurt just as much as in person.",
              "correct": true
            },
            {
              "text": "Yes — online meanness doesn’t count the same way.",
              "correct": false
            }
          ]
        },
        {
          "time": 350,
          "question": "After telling a trusted adult, the mean messages stop. What’s important to remember?",
          "choices": [
            {
              "text": "It’s always okay to tell an adult again if something like this happens in the future.",
              "correct": true
            },
            {
              "text": "Once it’s reported, nothing like it will ever happen again.",
              "correct": false
            }
          ]
        }
      ]
    }
  },
  "es": {
    "title": "Ciberacoso",
    "tagline": "Reconocer la crueldad en línea y saber cómo responder.",
    "practicePrompt": "Esta semana, practica mostrarle a un adulto una captura de pantalla de algo cruel, en lugar de responder.",
    "story": {
      "levels": [
        {
          "steps": [
            {
              "type": "narrative",
              "illustration": "cyberbully-uncomfortable",
              "kicker": "Paso 1",
              "text": "Alguien le envía a Alex un mensaje cruel en el chat de un juego, diciendo cosas hirientes sobre cómo juega.",
              "cta": "story_next"
            },
            {
              "type": "decision",
              "illustration": "cyberbully-uncomfortable",
              "kicker": "¿Qué debería hacer Alex?",
              "text": "Un mensaje hizo que Alex se sintiera mal. ¿Cuál es la opción más segura?",
              "choices": [
                {
                  "text": "Responder con un mensaje todavía más cruel.",
                  "correct": false,
                  "outcome": [
                    "Alex escribe un mensaje más cruel.",
                    "El jugador se enoja y envía más palabras crueles.",
                    "Ahora hay todavía más mensajes crueles en la pantalla."
                  ],
                  "feedback": "Responder con algo cruel usualmente empeora las cosas — es mejor mostrárselo a un adulto."
                },
                {
                  "text": "Mostrarle el mensaje a un adulto y dejar de jugar con esa persona.",
                  "correct": true,
                  "feedback": "¡Sí! Mostrarle a un adulto y alejarse de esa persona es exactamente la respuesta correcta."
                }
              ]
            },
            {
              "type": "dialogue",
              "illustration": "cyberbully-uncomfortable",
              "lines": [
                {
                  "speaker": "Jugador cruel",
                  "text": "Eres terrible en este juego, ja."
                },
                {
                  "speaker": "Alex",
                  "text": "Le voy a mostrar esto a mi mamá o a mi papá, y ya no voy a jugar contigo."
                }
              ],
              "choices": [
                {
                  "text": "Alex debería haber respondido con un mensaje todavía más cruel.",
                  "correct": false,
                  "outcome": [
                    "Alex envía un mensaje más cruel la próxima vez.",
                    "El jugador cruel envía todavía más mensajes crueles.",
                    "Ningún adulto lo sabe, así que nadie puede ayudar a que pare."
                  ],
                  "feedback": "Responder con algo cruel usualmente empeora la situación."
                },
                {
                  "text": "Mostrarle a un adulto y alejarse fue lo correcto.",
                  "correct": true,
                  "feedback": "Sí — esa es exactamente la respuesta correcta."
                }
              ]
            },
            {
              "type": "narrative",
              "illustration": "cyberbully-help",
              "kicker": "Paso 2",
              "text": "El adulto ayuda a Alex a bloquear a la persona y explica que ser cruel en línea nunca está bien.",
              "cta": "story_next"
            },
            {
              "type": "decision",
              "illustration": "cyberbully-help",
              "kicker": "Una pregunta más",
              "text": "¿Es diferente ser cruel con alguien en línea que ser cruel en persona?",
              "choices": [
                {
                  "text": "No — igual lastima los sentimientos y nunca está bien, aunque sea a través de una pantalla.",
                  "correct": true,
                  "feedback": "¡Exacto! Las palabras crueles lastiman, ya sea que se digan en persona o se escriban en línea."
                },
                {
                  "text": "Sí — la crueldad en línea realmente no cuenta ni importa.",
                  "correct": false,
                  "outcome": [
                    "Alex cree que la crueldad en línea no cuenta.",
                    "Alex le escribe algo cruel a otro jugador.",
                    "Ese jugador deja de jugar y se va del juego."
                  ],
                  "feedback": "Eso no es cierto — la crueldad en línea es tan real y dolorosa como la crueldad en persona."
                }
              ]
            },
            {
              "type": "dialogue",
              "illustration": "cyberbully-help",
              "lines": [
                {
                  "speaker": "Adulto",
                  "text": "Me alegra que me lo mostraras en vez de responder."
                },
                {
                  "speaker": "Alex",
                  "text": "¿De verdad la crueldad en línea cuenta igual que en persona?"
                }
              ],
              "choices": [
                {
                  "text": "La crueldad en línea realmente no cuenta ni importa.",
                  "correct": false,
                  "outcome": [
                    "Alex cree que la crueldad en línea no importa.",
                    "Alex sigue leyendo mensajes crueles y no le dice a nadie.",
                    "Los mensajes crueles siguen llegando, y ningún adulto lo sabe."
                  ],
                  "feedback": "Eso no es cierto — lastima igual que la crueldad en persona."
                },
                {
                  "text": "Lastima igual y nunca está bien, aunque sea a través de una pantalla.",
                  "correct": true,
                  "feedback": "Exacto — las palabras crueles lastiman, ya sea que se digan o se escriban."
                }
              ],
              "replySpeaker": "Adulto"
            },
            {
              "type": "decision",
              "illustration": "cyberbully-help",
              "kicker": "Una pregunta más",
              "text": "Más tarde, Alex ve un mensaje cruel sobre un amigo en el chat del juego. ¿Qué debe hacer Alex?",
              "choices": [
                {
                  "text": "Mandarle un mensaje cruel a ese jugador.",
                  "correct": false,
                  "outcome": [
                    "Alex escribe un mensaje cruel.",
                    "El otro jugador escribe más cosas crueles.",
                    "Ahora el chat está lleno de palabras crueles."
                  ],
                  "feedback": "Responder con mensajes crueles lo empeora. Muéstrale el mensaje a un adulto para que pueda ayudar."
                },
                {
                  "text": "Mostrarle el mensaje a un adulto.",
                  "correct": true,
                  "feedback": "Sí — cuando veas un mensaje cruel, muéstraselo a un adulto."
                }
              ]
            },
            {
              "type": "matching",
              "illustration": "cyberbully-help",
              "kicker": "¡Empareja!",
              "text": "Toca una idea a la izquierda, luego toca lo que significa a la derecha.",
              "pairs": [
                {
                  "left": "Mostrarle a un adulto",
                  "right": "Consigue ayuda para que pare"
                },
                {
                  "left": "Responder con un mensaje cruel",
                  "right": "Usualmente empeora las cosas"
                },
                {
                  "left": "Las palabras crueles en línea",
                  "right": "Lastiman igual que las palabras crueles en persona"
                }
              ]
            }
          ],
          "recap": [
            "Los mensajes crueles en línea lastiman tanto como las palabras crueles en persona.",
            "No respondas con mensajes crueles — muéstraselo a un adulto.",
            "Puedes bloquear a alguien que es cruel en línea o alejarte de esa persona.",
            "Ser cruel en línea nunca está bien.",
            "Responder con un mensaje cruel usualmente empeora las cosas en vez de mejorarlas."
          ],
          "flashcards": [
            {
              "front": "Alguien en el chat de un juego te dice: “¡Juegas muy mal!”",
              "back": "“Alguien me trató mal.”",
              "act": "Enséñale el mensaje a tu mamá o tu papá.",
              "say": true,
              "alts": [
                "En {game}, un jugador te dice {word}.",
                "Alguien te manda una cara fea en un juego."
              ],
              "slots": {
                "game": [
                  "tu juego de carreras",
                  "tu juego de construir",
                  "tu juego de animales"
                ],
                "word": [
                  "groserías",
                  "“bebé”",
                  "cosas feas"
                ]
              }
            },
            {
              "front": "Un jugador escribe: “Nadie te quiere.”",
              "back": "“Alguien me trató mal.”",
              "act": "Enséñale el mensaje a tu mamá o tu papá.",
              "say": true
            },
            {
              "front": "Alguien en un videojuego se burla de cómo juegas.",
              "back": "“Alguien me trató mal.”",
              "act": "Enséñale el juego a tu mamá o tu papá.",
              "say": true
            },
            {
              "front": "Alguien te manda un mensaje feo y te enojas.",
              "back": "“No voy a contestar feo.”",
              "act": "No le contestes. Busca a tu mamá o tu papá.",
              "say": true,
              "alts": [
                "Un jugador te dice: “{line}” Tienes ganas de contestarle algo feo."
              ],
              "slots": {
                "line": [
                  "¡Eres un bebé!",
                  "Tu dibujo está feo.",
                  "No puedes jugar con nosotros."
                ]
              }
            },
            {
              "front": "Quieres escribirle cosas feas a un jugador que te trató mal.",
              "back": "“No voy a contestar feo.”",
              "act": "No le contestes. Busca a tu mamá o tu papá.",
              "say": true
            },
            {
              "front": "Un amigo te dice: “Vamos a escribirle cosas feas a ese niño del juego.”",
              "back": "“No. Eso es cruel.”",
              "act": "No lo mandes. Cuéntale a tu mamá o tu papá.",
              "say": true,
              "alts": [
                "Un amigo quiere mandarle {thing} a otro niño.",
                {
                  "front": "Un amigo quiere publicar una foto chistosa de un niño para que todos se rían de él.",
                  "act": "No le ayudes. Cuéntale a tu mamá o tu papá."
                }
              ],
              "slots": {
                "thing": [
                  "una foto fea",
                  "un mensaje feo",
                  "una cara fea"
                ]
              }
            },
            {
              "front": "Un niño de tu clase quiere dejar un comentario feo en el video de una amiga.",
              "back": "“No. Eso es cruel.”",
              "act": "No le ayudes. Cuéntale a tu mamá o tu papá.",
              "say": true
            },
            {
              "front": "El mismo jugador te vuelve a mandar mensajes feos.",
              "back": "“¿Me ayudas a bloquearlo?”",
              "act": "Deja que tu mamá o tu papá te ayude a bloquear a ese jugador.",
              "say": true,
              "alts": [
                "Un jugador en {game} te sigue diciendo cosas feas.",
                "Alguien te sigue mandando fotos feas."
              ],
              "slots": {
                "game": [
                  "tu juego de carreras",
                  "tu juego de construir",
                  "tu juego de animales"
                ]
              }
            },
            {
              "front": "Un jugador no deja de tratarte mal, aunque ya dejaste de jugar con él.",
              "back": "“¿Me ayudas a bloquearlo?”",
              "act": "Deja que tu mamá o tu papá te ayude a bloquear a ese jugador.",
              "say": true
            }
          ]
        },
        {
          "steps": [
            {
              "type": "narrative",
              "illustration": "cyberbully-uncomfortable",
              "kicker": "Paso 1",
              "text": "Un chat de grupo empieza a burlarse de una foto que Alex publicó, con varios compañeros agregando comentarios crueles.",
              "cta": "story_next"
            },
            {
              "type": "decision",
              "illustration": "cyberbully-uncomfortable",
              "kicker": "¿Qué debería hacer Alex?",
              "text": "Varias personas se están sumando para escribir comentarios crueles. ¿Cuál es la mejor opción?",
              "choices": [
                {
                  "text": "Borrar la app y nunca volver a conectarse.",
                  "correct": false,
                  "outcome": [
                    "Alex borra la app y deja de conectarse.",
                    "Alex ya no puede hablar con amigos ni jugar sus juegos favoritos.",
                    "Los comentarios crueles siguen ahí, y ningún adulto sabe de ellos."
                  ],
                  "feedback": "Eso es un paso más grande de lo necesario — la meta es manejar esta situación específica, no evitar estar en línea para siempre."
                },
                {
                  "text": "Guardar o tomar capturas de pantalla de los mensajes, salir del chat y contarle a un adulto de confianza.",
                  "correct": true,
                  "feedback": "Sí — guardar evidencia, alejarse del chat y contarle a un adulto de confianza es exactamente la respuesta correcta."
                },
                {
                  "text": "Intentar defender la foto discutiendo con todos en el chat.",
                  "correct": false,
                  "outcome": [
                    "Alex empieza a discutir con todos en el chat de grupo.",
                    "Más compañeros se unen y los comentarios crueles empeoran.",
                    "Los compañeros toman capturas de las respuestas enojadas de Alex, y la avalancha de comentarios sigue creciendo."
                  ],
                  "feedback": "Discutir en el momento a menudo empeora una avalancha de comentarios — es más efectivo alejarse e involucrar a un adulto de confianza."
                }
              ]
            },
            {
              "type": "dialogue",
              "illustration": "cyberbully-uncomfortable",
              "lines": [
                {
                  "speaker": "Amigo",
                  "text": "¡Todos se están sumando en el chat para burlarse de tu foto!"
                },
                {
                  "speaker": "Alex",
                  "text": "Voy a tomar capturas de pantalla, salir del chat y contarle a mi mamá."
                }
              ],
              "choices": [
                {
                  "text": "Alex debería intentar defender la foto discutiendo con todos.",
                  "correct": false,
                  "outcome": [
                    "Alex regresa al chat para discutir con todos.",
                    "Los compañeros hacen todavía más bromas sobre las respuestas de Alex.",
                    "Ahora hay más mensajes crueles, y las respuestas de Alex se comparten por todos lados."
                  ],
                  "feedback": "Discutir usualmente empeora una avalancha de comentarios — salir y contarle a un adulto de confianza fue lo correcto."
                },
                {
                  "text": "Guardar capturas de pantalla y salir del chat fue la decisión correcta.",
                  "correct": true,
                  "feedback": "Sí — esa es exactamente la respuesta correcta a una avalancha de comentarios."
                }
              ]
            },
            {
              "type": "narrative",
              "illustration": "cyberbully-help",
              "kicker": "Paso 2",
              "text": "Alex le muestra las capturas de pantalla a su mamá. Ella contacta a la escuela, y la situación del chat de grupo se resuelve.",
              "cta": "story_next"
            },
            {
              "type": "decision",
              "illustration": "cyberbully-help",
              "kicker": "Una pregunta más",
              "text": "¿Por qué es útil guardar capturas de pantalla o evidencia del ciberacoso antes de salir de un chat o bloquear a alguien?",
              "choices": [
                {
                  "text": "Porque ayuda a un adulto de confianza a entender exactamente qué pasó y puede usarse para resolverlo correctamente.",
                  "correct": true,
                  "feedback": "Exacto — la evidencia, como las capturas de pantalla, ayuda a los adultos de confianza a actuar de la forma correcta, sobre todo con una escuela o una app."
                },
                {
                  "text": "Porque las vas a necesitar para responder y discutir después.",
                  "correct": false,
                  "outcome": [
                    "Alex guarda las capturas para responder y discutir después.",
                    "Alex las manda al chat de grupo y empieza otra pelea.",
                    "El chat se pone más cruel, y ningún adulto de confianza sabe qué pasó."
                  ],
                  "feedback": "La idea no es responder y discutir — es darle a un adulto de confianza evidencia clara de lo que pasó para que pueda ayudar."
                }
              ]
            },
            {
              "type": "dialogue",
              "illustration": "cyberbully-help",
              "lines": [
                {
                  "speaker": "Mamá",
                  "text": "Estas capturas de pantalla realmente me ayudan a entender qué pasó."
                },
                {
                  "speaker": "Alex",
                  "text": "¿Por qué no podía simplemente contarte lo que pasó sin capturas de pantalla?"
                }
              ],
              "choices": [
                {
                  "text": "Las capturas de pantalla solo sirven para responder y discutir después.",
                  "correct": false,
                  "outcome": [
                    "Alex cree que las capturas solo sirven para discutir.",
                    "Alex las borra e intenta contar lo del chat de memoria.",
                    "Mamá no puede ver lo que dijeron, así que le cuesta más ayudar."
                  ],
                  "feedback": "Ese no es el propósito — las capturas de pantalla ayudan a un adulto de confianza a ver exactamente qué pasó."
                },
                {
                  "text": "Las capturas de pantalla ayudan a un adulto de confianza a entender exactamente qué pasó.",
                  "correct": true,
                  "feedback": "Exacto — la evidencia clara les ayuda a actuar de la forma correcta."
                }
              ],
              "replySpeaker": "Mamá"
            },
            {
              "type": "decision",
              "illustration": "cyberbully-uncomfortable",
              "kicker": "Una pregunta más",
              "text": "Unos días después, un compañero le manda a Alex una foto chistosa de otro niño y escribe: “¡Compártela para que todos se rían!” ¿Cuál es la mejor opción?",
              "choices": [
                {
                  "text": "Compartirla en el chat de grupo, porque todos los demás la están compartiendo.",
                  "correct": false,
                  "outcome": [
                    "Alex comparte la foto.",
                    "Más compañeros agregan comentarios crueles.",
                    "El otro niño siente el mismo dolor que sintió Alex."
                  ],
                  "feedback": "Compartir una foto para burlarse de alguien es ciberacoso. No la compartas y cuéntale a un adulto de confianza."
                },
                {
                  "text": "Escribir un comentario cruel sobre la foto y borrarlo después.",
                  "correct": false,
                  "outcome": [
                    "Alex escribe un comentario cruel.",
                    "Otras personas lo ven antes de que se borre.",
                    "Algunas le toman capturas de pantalla."
                  ],
                  "feedback": "Los comentarios crueles se pueden ver y guardar rápido, aunque los borres. No compartas ni comentes, y cuéntale a un adulto de confianza."
                },
                {
                  "text": "No compartirla. Responder: “No, eso es cruel”, y contarle a un adulto de confianza.",
                  "correct": true,
                  "feedback": "Sí — no compartir, decir que no y contarle a un adulto de confianza ayuda a detener las burlas antes de que empiecen."
                }
              ]
            },
            {
              "type": "matching",
              "illustration": "cyberbully-help",
              "kicker": "¡Empareja!",
              "text": "Toca una idea a la izquierda, luego toca lo que significa a la derecha.",
              "pairs": [
                {
                  "left": "Discutir durante una avalancha de comentarios",
                  "right": "Suele empeorar el conflicto en lugar de terminarlo"
                },
                {
                  "left": "Guardar capturas de pantalla",
                  "right": "Ayuda a un adulto de confianza a entender exactamente qué pasó"
                },
                {
                  "left": "Salir del chat",
                  "right": "Un buen primer paso ante una avalancha de comentarios"
                }
              ]
            }
          ],
          "recap": [
            "Cuando varias personas se suman para escribir comentarios crueles, guarda capturas de pantalla antes de salir del chat.",
            "Cuéntale a un adulto de confianza y muéstrale la evidencia.",
            "Discutir en el chat usualmente empeora una avalancha de comentarios.",
            "Las capturas de pantalla ayudan a los adultos de confianza a entender y resolver la situación.",
            "Discutir suele empeorar una avalancha de comentarios en lugar de terminarla."
          ],
          "flashcards": [
            {
              "front": "En un chat de grupo empiezan a burlarse de una foto que publicaste.",
              "back": "“Primero la captura, después me salgo.”",
              "act": "Toma una captura de pantalla, sal del chat y cuéntale a un adulto de confianza.",
              "say": true,
              "alts": [
                "Unos niños en un chat de grupo se burlan de {thing}.",
                "Alguien publica un chiste cruel sobre ti en el chat de la clase."
              ],
              "slots": {
                "thing": [
                  "tu dibujo",
                  "tu video",
                  "tu corte de pelo",
                  "tu mensaje de voz"
                ]
              }
            },
            {
              "front": "Varios compañeros dejan comentarios crueles en tu video.",
              "back": "“Primero la captura, después me salgo.”",
              "act": "Toma una captura de pantalla, sal del chat y cuéntale a un adulto de confianza.",
              "say": true
            },
            {
              "front": "Tomaste capturas de un chat de grupo cruel. Ahora ves a un adulto de confianza.",
              "back": "“Me están tratando mal en internet. ¿Me ayuda?”",
              "act": "Enséñale las capturas y cuéntale lo que pasó.",
              "say": true,
              "alts": [
                "Alguien te sigue mandando mensajes crueles {where}.",
                "Un compañero publicó un comentario cruel sobre ti y ahora te sientes triste."
              ],
              "slots": {
                "where": [
                  "en un juego",
                  "en el chat de la clase",
                  "en una aplicación de videos"
                ]
              }
            },
            {
              "front": "Unos niños en un juego te siguen sacando de la partida y poniéndote apodos.",
              "back": "“Me están tratando mal en internet. ¿Me ayuda?”",
              "act": "Enséñale los mensajes a un adulto de confianza y cuéntale lo que pasó.",
              "say": true
            },
            {
              "front": "Alguien en el chat escribe: “¡Anda, contesta algo!”",
              "back": "“No voy a discutir en internet.”",
              "act": "No contestes. Sal del chat y cuéntale a un adulto de confianza.",
              "say": true,
              "alts": [
                "Quieres mandarle un mensaje largo y enojado a {who}.",
                "Alguien escribe: “{line}” Luego espera a que contestes."
              ],
              "slots": {
                "who": [
                  "alguien del chat de grupo",
                  "un jugador que se burló de ti",
                  "un compañero que publicó algo sobre ti"
                ],
                "line": [
                  "¡Demuéstralo!",
                  "Te da miedo contestar.",
                  "Todos se están riendo de ti."
                ]
              }
            },
            {
              "front": "Sientes enojo y quieres defender tu foto ante todos en el chat.",
              "back": "“No voy a discutir en internet.”",
              "act": "No contestes. Sal del chat y cuéntale a un adulto de confianza.",
              "say": true
            },
            {
              "front": "En un chat de grupo se están burlando de un compañero.",
              "back": "“¿Estás bien? Siento mucho lo que te dijeron.”",
              "act": "Cuéntale también a un adulto de confianza sobre el chat.",
              "say": true,
              "alts": [
                "Ves comentarios crueles en el video de {who}.",
                "Un compañero se ve triste porque se burlaron de él en internet."
              ],
              "slots": {
                "who": [
                  "un amigo",
                  "una compañera",
                  "tu prima"
                ]
              }
            },
            {
              "front": "A un niño nuevo lo dejaron fuera del chat de la clase y le pusieron apodos.",
              "back": "“¿Estás bien? Siento mucho lo que te dijeron.”",
              "act": "Cuéntale también a un adulto de confianza sobre el chat.",
              "say": true
            },
            {
              "front": "Alguien te manda una foto vergonzosa de un compañero y dice: “¡Pásala!”",
              "back": "“No voy a compartir eso.”",
              "act": "No la reenvíes. Cuéntale a un adulto de confianza.",
              "say": true,
              "alts": [
                {
                  "front": "Un amigo te pide que compartas {thing}.",
                  "act": "No lo compartas. Cuéntale a un adulto de confianza."
                },
                "Alguien dice: “¡Dale me gusta para que tenga más vistas!” La publicación se burla de un niño."
              ],
              "slots": {
                "thing": [
                  "un meme cruel sobre un compañero",
                  "un video de un niño que se cae",
                  "un chisme sobre una compañera"
                ]
              }
            },
            {
              "front": "En un chat de grupo piden que todos vuelvan a publicar un chiste cruel sobre un niño.",
              "back": "“No voy a compartir eso.”",
              "act": "No lo compartas. Cuéntale a un adulto de confianza.",
              "say": true
            }
          ]
        },
        {
          "steps": [
            {
              "type": "narrative",
              "illustration": "cyberbully-uncomfortable",
              "kicker": "Paso 1",
              "text": "Alex descubre que alguien creó una cuenta falsa con el nombre y las fotos de Alex, y publica mensajes inventados y vergonzosos. Otros compañeros ya empezaron a verlos y a reaccionar.",
              "cta": "story_next"
            },
            {
              "type": "decision",
              "illustration": "cyberbully-uncomfortable",
              "kicker": "¿Qué debería hacer Alex?",
              "text": "Esto es suplantación de identidad, no solo comentarios crueles. ¿Cuál es la opción más segura y efectiva?",
              "choices": [
                {
                  "text": "Crear otra cuenta falsa para avergonzar a quien hizo esto.",
                  "correct": false,
                  "outcome": [
                    "Alex crea una cuenta falsa para avergonzar a quien hizo la primera.",
                    "La otra persona se enoja y publica cosas todavía más vergonzosas como si fuera Alex.",
                    "Ahora hay dos cuentas falsas, y Alex también podría meterse en problemas."
                  ],
                  "feedback": "Vengarse con otra cuenta falsa usualmente escala las cosas y puede crear más problemas — reportar la cuenta e involucrar a adultos de confianza es más efectivo."
                },
                {
                  "text": "Tomar capturas de pantalla de la cuenta falsa, reportarla a la plataforma y contarle a un adulto de confianza (y posiblemente a la escuela) de inmediato.",
                  "correct": true,
                  "feedback": "Sí — documentarlo, reportarlo a la plataforma e involucrar a un adulto de confianza (y a la escuela, ya que los compañeros lo están viendo) es exactamente la respuesta correcta."
                },
                {
                  "text": "Ignorarlo completamente y esperar que los compañeros se den cuenta solos de que es falso.",
                  "correct": false,
                  "outcome": [
                    "Alex ignora la cuenta falsa y espera que los compañeros se den cuenta solos.",
                    "Más compañeros ven las publicaciones inventadas, y algunos empiezan a creerlas.",
                    "Las publicaciones vergonzosas siguen difundiéndose, y ningún adulto sabe lo que está pasando."
                  ],
                  "feedback": "Ignorarlo permite que el contenido falso y vergonzoso siga difundiéndose — reportarlo y pedir ayuda resuelve el problema directamente."
                }
              ]
            },
            {
              "type": "dialogue",
              "illustration": "cyberbully-uncomfortable",
              "lines": [
                {
                  "speaker": "Alex",
                  "text": "¡Alguien hizo una cuenta falsa con mi nombre y mis fotos!"
                },
                {
                  "speaker": "Mamá",
                  "text": "Vamos a tomarle una captura de pantalla y reportarla de inmediato."
                }
              ],
              "choices": [
                {
                  "text": "Alex debería crear otra cuenta falsa para avergonzar a esa persona.",
                  "correct": false,
                  "outcome": [
                    "Alex crea otra cuenta falsa para avergonzar a esa persona.",
                    "La escuela se entera, y ahora Alex también es parte del problema.",
                    "En lugar de ser a quien lastimaron, Alex tiene que explicar lo que hizo."
                  ],
                  "feedback": "Vengarse usualmente escala las cosas — tomar captura y reportar fue la mejor respuesta."
                },
                {
                  "text": "Tomar captura de pantalla y reportar la cuenta fue la respuesta correcta.",
                  "correct": true,
                  "feedback": "Sí — esa es exactamente la respuesta correcta a la suplantación de identidad."
                }
              ]
            },
            {
              "type": "narrative",
              "illustration": "cyberbully-help",
              "kicker": "Paso 2",
              "text": "La mamá de Alex ayuda a reportar la cuenta falsa a la plataforma y contacta a la escuela. La cuenta es eliminada, y la escuela lo aborda con los estudiantes.",
              "cta": "story_next"
            },
            {
              "type": "decision",
              "illustration": "cyberbully-help",
              "kicker": "Una pregunta más",
              "text": "¿Por qué la suplantación de identidad (una cuenta falsa que se hace pasar por ti) a menudo necesita tanto un reporte a la plataforma COMO contarle a un adulto de confianza, en lugar de solo uno de los dos?",
              "choices": [
                {
                  "text": "Porque la plataforma puede eliminar la cuenta, pero un adulto de confianza puede ayudar a abordar el impacto en el mundo real, como que los compañeros la hayan visto.",
                  "correct": true,
                  "feedback": "Exactamente — esos son dos problemas diferentes (que la cuenta exista, y que la gente ya la haya visto) que necesitan dos tipos diferentes de ayuda."
                },
                {
                  "text": "Porque solo reportar a la plataforma siempre resuelve todo de inmediato.",
                  "correct": false,
                  "outcome": [
                    "Alex cree que reportar a la plataforma resuelve todo de inmediato.",
                    "La cuenta desaparece, pero los compañeros todavía recuerdan las publicaciones y siguen burlándose.",
                    "Ningún adulto en la escuela lo sabe, así que las burlas siguen y Alex tiene que enfrentarlo sin ayuda."
                  ],
                  "feedback": "Reportar ayuda a eliminar la cuenta, pero no deshace que los compañeros ya la hayan visto — por eso también importa contarle a un adulto de confianza."
                }
              ]
            },
            {
              "type": "dialogue",
              "illustration": "cyberbully-help",
              "lines": [
                {
                  "speaker": "Mamá",
                  "text": "La plataforma eliminó la cuenta falsa."
                },
                {
                  "speaker": "Alex",
                  "text": "¿Eso significa que todo está arreglado ya?"
                }
              ],
              "choices": [
                {
                  "text": "Sí, que solo reportar a la plataforma resuelve todo de inmediato.",
                  "correct": false,
                  "outcome": [
                    "Alex decide que el reporte a la plataforma arregló todo y no le cuenta a la escuela.",
                    "En la escuela, los compañeros siguen hablando de las publicaciones falsas que vieron.",
                    "Las burlas siguen por días, y ningún maestro sabe por qué está pasando."
                  ],
                  "feedback": "No deshace que los compañeros ya la hayan visto — la escuela todavía necesitaba involucrarse."
                },
                {
                  "text": "La escuela todavía necesita saberlo, porque los compañeros ya la vieron.",
                  "correct": true,
                  "feedback": "Exacto — esa es la otra mitad de resolver esto bien."
                }
              ],
              "replySpeaker": "Mamá"
            },
            {
              "type": "sequence",
              "illustration": "cyberbully-help",
              "kicker": "¿Qué sigue?",
              "stepsSoFar": [
                "Alex descubrió una cuenta falsa que se hacía pasar por Alex con mensajes vergonzosos inventados.",
                "Alex le contó a su mamá, y tomaron capturas de pantalla de la cuenta.",
                "Reportaron la cuenta a la plataforma, y su mamá contactó a la escuela."
              ],
              "text": "Después, un amigo dice que solo reportarlo a la plataforma debería haber sido suficiente. ¿Qué debería recordar Alex?",
              "choices": [
                {
                  "text": "Solo reportar a la plataforma siempre resuelve todo, incluso lo que ya vieron los compañeros.",
                  "correct": false,
                  "outcome": [
                    "Alex está de acuerdo en que reportar a la plataforma fue suficiente.",
                    "La próxima vez, Alex solo reporta y no le cuenta a un adulto de confianza.",
                    "Los compañeros que ya vieron las publicaciones siguen creyéndolas, y nadie ayuda a arreglarlo."
                  ],
                  "feedback": "Reportar ayuda a eliminar la cuenta, pero no deshace que los compañeros ya la hayan visto."
                },
                {
                  "text": "La plataforma elimina la cuenta, pero se necesita un adulto de confianza para abordar el impacto real, como que los compañeros ya la hayan visto.",
                  "correct": true,
                  "feedback": "Exacto — son dos problemas diferentes, y cada uno necesita su propio tipo de ayuda."
                }
              ]
            }
          ],
          "recap": [
            "La suplantación de identidad (una cuenta falsa que usa tu nombre/fotos) es una forma seria de ciberacoso.",
            "Tómale captura de pantalla, repórtala a la plataforma y cuéntale a un adulto de confianza y posiblemente a la escuela.",
            "Crear otra cuenta falsa para vengarte usualmente empeora las cosas.",
            "Reportar a la plataforma y contarle a un adulto de confianza resuelven dos partes diferentes del problema.",
            "La plataforma elimina la cuenta; un adulto de confianza aborda el impacto real de que la gente ya la haya visto."
          ],
          "flashcards": [
            {
              "front": "Un compañero te pregunta por qué publicaste algo vergonzoso, pero lo publicó una cuenta falsa.",
              "back": "“Esa cuenta no soy yo. La voy a reportar.”",
              "act": "Toma captura de la cuenta falsa, repórtala y cuéntale a un adulto de confianza.",
              "say": true,
              "alts": [
                "Un amigo te manda el enlace de una cuenta falsa con {thing}.",
                "Alguien hizo un perfil falso haciéndose pasar por ti, y les está escribiendo a {who}."
              ],
              "slots": {
                "thing": [
                  "tu nombre y tus fotos",
                  "tu foto de la escuela",
                  "tu nombre y publicaciones inventadas"
                ],
                "who": [
                  "tus compañeros de clase",
                  "tus compañeros de equipo",
                  "tus amigos"
                ]
              }
            },
            {
              "front": "Hay gente reaccionando a publicaciones de una cuenta que usa tu nombre y tu foto.",
              "back": "“Esa cuenta no soy yo. La voy a reportar.”",
              "act": "Toma captura de la cuenta falsa, repórtala y cuéntale a un adulto de confianza.",
              "say": true
            },
            {
              "front": "Una cuenta falsa con tu nombre publica mensajes inventados. Vas con el consejero de la escuela.",
              "back": "“Necesito su ayuda. Aquí están las capturas.”",
              "act": "Enséñale todo y explícale lo que pasó.",
              "say": true,
              "alts": [
                "Vas a hablar con un maestro sobre {thing}.",
                {
                  "front": "Alguien publicó una foto tuya editada y tus compañeros la están compartiendo. Vas con un adulto de confianza.",
                  "act": "Enséñale las capturas y reporta la publicación."
                }
              ],
              "slots": {
                "thing": [
                  "un chisme en el chat de grupo de la clase",
                  "comentarios crueles que no paran",
                  "una cuenta falsa que se hace pasar por ti"
                ]
              }
            },
            {
              "front": "Un chat de grupo lleva una semana publicando cosas sobre ti todas las noches. Vas con un adulto de confianza.",
              "back": "“Necesito su ayuda. Aquí están las capturas.”",
              "act": "Enséñale todo y explícale lo que pasó.",
              "say": true
            },
            {
              "front": "Quieres hacer una cuenta falsa para avergonzar a quien hizo una de ti.",
              "back": "“No voy a vengarme. Lo voy a reportar.”",
              "act": "No publiques nada. Reporta la cuenta y cuéntale a un adulto de confianza.",
              "say": true,
              "alts": [
                "Sabes un secreto de {who} y quieres publicarlo porque te trató mal.",
                "Un amigo dice: “Hagamos un meme de esa persona para que sepa lo que se siente.”"
              ],
              "slots": {
                "who": [
                  "la persona que hizo la cuenta falsa",
                  "un chico que publicó cosas sobre ti",
                  "la compañera que empezó el chisme"
                ]
              }
            },
            {
              "front": "Sientes mucho enojo y quieres mandarle un mensaje amenazante a quien te acosa.",
              "back": "“No voy a vengarme. Lo voy a reportar.”",
              "act": "No lo mandes. Reporta el acoso y cuéntale a un adulto de confianza.",
              "say": true
            },
            {
              "front": "Un compañero publicó un video tuyo llorando sin preguntarte.",
              "back": "“Por favor, borra esa publicación ya.”",
              "act": "Si no la borra, repórtala y cuéntale a un adulto de confianza.",
              "say": true,
              "alts": [
                "Alguien publicó {thing} de ti para que otros se rían.",
                "Un amigo compartió con toda la clase una captura de tu mensaje privado."
              ],
              "slots": {
                "thing": [
                  "una foto editada",
                  "un video vergonzoso",
                  "un meme"
                ]
              }
            },
            {
              "front": "Alguien publicó algo cruel sobre ti en la página del equipo.",
              "back": "“Por favor, borra esa publicación ya.”",
              "act": "Si no la borra, repórtala y cuéntale a un adulto de confianza.",
              "say": true
            },
            {
              "front": "Un chat de grupo está compartiendo un chisme sobre un compañero.",
              "back": "“Eso no está bien. No lo voy a compartir.”",
              "act": "Sal del chat, reporta las publicaciones y pregúntale a esa persona cómo está.",
              "say": true,
              "alts": [
                "Alguien en tu chat publica {thing} y pide que todos lo compartan.",
                {
                  "front": "Unos amigos te retan a dejar un comentario cruel en la publicación de una compañera.",
                  "act": "No publiques nada. Cuéntale a un adulto de confianza si sigue pasando."
                }
              ],
              "slots": {
                "thing": [
                  "un video que se burla de un estudiante nuevo",
                  "un meme sobre una compañera",
                  "un chisme falso sobre un compañero de equipo"
                ]
              }
            },
            {
              "front": "Tu amigo te manda una cuenta falsa que se burla de un estudiante de tu escuela.",
              "back": "“Eso no está bien. No lo voy a compartir.”",
              "act": "Reporta la cuenta y cuéntale a un adulto de confianza.",
              "say": true
            }
          ]
        }
      ]
    },
    "flashcards": [
      {
        "front": "Alguien envía un mensaje cruel en el chat de un juego. ¿Qué debes hacer?",
        "back": "Mostrarle a un adulto y alejarte de esa persona."
      },
      {
        "front": "¿Es diferente ser cruel en línea que ser cruel en persona?",
        "back": "No — lastima igual y nunca está bien."
      },
      {
        "front": "En un chat de grupo, muchos se suman para escribir comentarios crueles sobre tu foto. ¿Qué debes hacer primero?",
        "back": "Guardar capturas de pantalla, luego salir del chat y contarle a un adulto de confianza."
      },
      {
        "front": "¿Por qué guardar capturas de pantalla antes de salir de un chat cruel?",
        "back": "Para que un adulto de confianza pueda ver exactamente qué pasó."
      },
      {
        "front": "¿Qué es la suplantación de identidad en línea?",
        "back": "Alguien que crea una cuenta falsa y se hace pasar por ti."
      },
      {
        "front": "¿Qué debes hacer sobre una cuenta falsa que te suplanta?",
        "back": "Tómale captura, repórtala a la plataforma y cuéntale a un adulto de confianza."
      }
    ],
    "video": {
      "youtubeId": "VBOiF4ius6A",
      "title": "Entendiendo el ciberacoso",
      "checkpoints": [
        {
          "time": 25,
          "question": "Alguien envía un mensaje cruel en el chat de un juego. ¿Qué debería hacer el personaje?",
          "choices": [
            {
              "text": "Mostrarle a un adulto y alejarse.",
              "correct": true
            },
            {
              "text": "Responder con un mensaje más cruel.",
              "correct": false
            }
          ]
        },
        {
          "time": 60,
          "question": "En un chat de grupo, muchos se suman para escribir comentarios crueles. ¿Qué debería hacer el personaje?",
          "choices": [
            {
              "text": "Guardar capturas de pantalla y contarle a un adulto de confianza.",
              "correct": true
            },
            {
              "text": "Discutir en el chat.",
              "correct": false
            }
          ]
        },
        {
          "time": 160,
          "question": "Alguien crea una cuenta falsa haciéndose pasar por el personaje. ¿Qué debería hacer?",
          "choices": [
            {
              "text": "Tomar una captura de pantalla, reportarla y contarle a un adulto de confianza.",
              "correct": true
            },
            {
              "text": "Crear otra cuenta falsa para desquitarse.",
              "correct": false
            }
          ]
        },
        {
          "time": 260,
          "question": "Un amigo dice que la maldad en línea “realmente no cuenta.” ¿Es eso cierto?",
          "choices": [
            {
              "text": "No — ser cruel en línea puede doler tanto como en persona.",
              "correct": true
            },
            {
              "text": "Sí — la maldad en línea no cuenta de la misma manera.",
              "correct": false
            }
          ]
        },
        {
          "time": 350,
          "question": "Después de contarle a un adulto de confianza, los mensajes crueles se detienen. ¿Qué es importante recordar?",
          "choices": [
            {
              "text": "Siempre está bien volver a contarle a un adulto si algo así pasa en el futuro.",
              "correct": true
            },
            {
              "text": "Una vez reportado, algo así nunca volverá a pasar.",
              "correct": false
            }
          ]
        }
      ]
    }
  }
};
})();
