/* GENERATED FILE -- do not hand-edit. Edit js/data.js, then run:
     node tools/build-content.js */
(function(){
  TOPIC_CONTENT['medical-safety'] = {
  "en": {
    "title": "Going to the Doctor or Dentist",
    "tagline": "What to expect at checkups, and how it’s okay to ask questions.",
    "practicePrompt": "This week, practice with a grown-up: think of one question you could ask a doctor or dentist at your next visit.",
    "story": {
      "levels": [
        {
          "steps": [
            {
              "type": "narrative",
              "illustration": "doctor-waiting",
              "kicker": "Step 1",
              "text": "Alex has a checkup at the doctor’s office today. The waiting room has a new toy Alex hasn’t seen before, but the visit itself feels a little unknown.",
              "cta": "story_next"
            },
            {
              "type": "decision",
              "illustration": "doctor-waiting",
              "kicker": "What should Alex do?",
              "text": "The visit feels a little scary since Alex isn’t sure what will happen. What should Alex do?",
              "choices": [
                {
                  "text": "Refuse to go into the room at all.",
                  "correct": false,
                  "outcome": [
                    "Alex will not go into the room.",
                    "The doctor has to wait. Mom has to wait.",
                    "The doctor sees other kids. Alex has to come back another day."
                  ],
                  "feedback": "It’s okay to feel nervous, but there are ways to feel calmer instead of refusing to go in."
                },
                {
                  "text": "Ask a grown-up what will happen, and bring something comforting like a favorite toy.",
                  "correct": true,
                  "feedback": "Yes! Asking what to expect and bringing something comforting can help a visit feel less scary."
                }
              ]
            },
            {
              "type": "dialogue",
              "illustration": "doctor-waiting",
              "lines": [
                {
                  "speaker": "Alex",
                  "text": "What’s going to happen at my checkup?"
                },
                {
                  "speaker": "Mom",
                  "text": "The doctor will check your ears, listen to your heart, and check your height. It won’t hurt."
                }
              ],
              "choices": [
                {
                  "text": "Alex should have just waited to be surprised.",
                  "correct": false,
                  "outcome": [
                    "Alex thinks, “Next time, I won’t ask.”",
                    "At the next visit, the doctor does something new.",
                    "Alex didn’t know it was coming, jumps, and the doctor has to stop and start over."
                  ],
                  "feedback": "Asking ahead of time helps a visit feel less scary than being surprised."
                },
                {
                  "text": "Asking what would happen ahead of time was a good idea.",
                  "correct": true,
                  "feedback": "Yes! Asking ahead of time was a good idea."
                }
              ]
            },
            {
              "type": "narrative",
              "illustration": "doctor-checkup",
              "kicker": "Step 2",
              "text": "The doctor uses a small light to look in Alex’s ears and a stethoscope to listen to Alex’s heart, with Mom right there the whole time.",
              "cta": "story_next"
            },
            {
              "type": "decision",
              "illustration": "doctor-checkup",
              "kicker": "One more check",
              "text": "If something feels uncomfortable during the checkup, what can Alex do?",
              "choices": [
                {
                  "text": "Just stay quiet and hope it ends soon.",
                  "correct": false,
                  "outcome": [
                    "Alex stays quiet and holds very still.",
                    "The part that feels bad keeps going.",
                    "Nobody knows, so the doctor doesn’t stop or slow down."
                  ],
                  "feedback": "You don’t have to just wait quietly — you can say something or ask for a short break."
                },
                {
                  "text": "Tell the doctor or the trusted grown-up in the room, or ask for a short break.",
                  "correct": true,
                  "feedback": "Yes! It’s always okay to speak up or ask for a break during a checkup."
                }
              ]
            },
            {
              "type": "dialogue",
              "illustration": "doctor-checkup",
              "lines": [
                {
                  "speaker": "Alex",
                  "text": "Can I have a second before the next part?"
                },
                {
                  "speaker": "Doctor",
                  "text": "Of course, take your time."
                }
              ],
              "choices": [
                {
                  "text": "Alex shouldn’t have asked for a break.",
                  "correct": false,
                  "outcome": [
                    "Alex thinks asking for a break was wrong.",
                    "Next time, Alex doesn’t ask, even when it’s too much.",
                    "Alex starts crying, and the doctor has to stop the checkup."
                  ],
                  "feedback": "Asking for a break is always okay during a checkup."
                },
                {
                  "text": "Asking for a short break was a good choice.",
                  "correct": true,
                  "feedback": "Yes! Asking for a short break was a good choice."
                }
              ],
              "replySpeaker": "Doctor"
            },
            {
              "type": "decision",
              "illustration": "doctor-checkup",
              "kicker": "One more check",
              "text": "The doctor holds up a little flat stick and says, “Now I will look in your mouth.” Alex is not sure what the stick is for. What can Alex do?",
              "choices": [
                {
                  "text": "Keep lips shut tight and turn away.",
                  "correct": false,
                  "outcome": [
                    "Alex turns away with lips shut tight.",
                    "The doctor can’t check Alex’s throat.",
                    "Alex still doesn’t know what the stick is for."
                  ],
                  "feedback": "When you are not sure, you can ask, “What is that for?” The doctor will tell you."
                },
                {
                  "text": "Ask, “What is that stick for?”",
                  "correct": true,
                  "feedback": "Yes — asking what something is for helps a checkup feel less scary."
                }
              ]
            },
            {
              "type": "matching",
              "illustration": "doctor-checkup",
              "kicker": "Match them up!",
              "text": "Tap an idea on the left, then tap what it means on the right.",
              "pairs": [
                {
                  "left": "Trusted grown-up in the room",
                  "right": "Makes checkup touch different from a warning-sign touch"
                },
                {
                  "left": "Asking what will happen",
                  "right": "Helps a visit feel less scary"
                },
                {
                  "left": "Asking for a short break",
                  "right": "Something you’re always allowed to do at a checkup"
                }
              ]
            }
          ],
          "recap": [
            "It’s normal to feel nervous about a checkup, and there are ways to feel calmer.",
            "Asking what will happen ahead of time can help.",
            "A trusted grown-up being in the room is part of what makes checkup touch different from a warning sign.",
            "You can always speak up or ask for a short break if something feels uncomfortable.",
            "Bringing something comforting, like a favorite toy, is okay too."
          ],
          "flashcards": [
            {
              "front": "You are going to the doctor today. You feel nervous.",
              "back": "“What will happen today?”",
              "act": "Ask Mom or Dad. Bring a favorite toy.",
              "say": true,
              "alts": [
                "You are in the {place} waiting room. You don’t know what will happen.",
                "Today is your {visit}. You feel a little scared."
              ],
              "slots": {
                "place": [
                  "doctor’s",
                  "dentist’s"
                ],
                "visit": [
                  "checkup",
                  "dentist visit",
                  "eye checkup"
                ]
              }
            },
            {
              "front": "The nurse calls your name. You feel unsure.",
              "back": "“What will happen today?”",
              "act": "Ask your grown-up. Hold their hand.",
              "say": true
            },
            {
              "front": "The doctor is checking your ears. It feels like too much.",
              "back": "“I need a break, please.”",
              "act": "Tell the doctor. Take a short break, then try again.",
              "say": true,
              "alts": [
                "At your checkup, {what}."
              ],
              "slots": {
                "what": [
                  "the light feels too bright",
                  "the cold stethoscope feels strange",
                  "the room feels too loud",
                  "you feel very wiggly"
                ]
              }
            },
            {
              "front": "The dentist is cleaning your teeth. You need to stop for a moment.",
              "back": "“I need a break, please.”",
              "act": "Raise your hand, then say it.",
              "say": true
            },
            {
              "front": "The doctor asks, “Where does it hurt?”",
              "back": "“It hurts right here.”",
              "act": "Point to the spot that hurts.",
              "say": true,
              "alts": [
                {
                  "front": "Your {part} hurts. Mom asks, “What’s wrong?”",
                  "act": "Point to where it hurts."
                },
                "The nurse asks, “Can you show me where it hurts?”"
              ],
              "slots": {
                "part": [
                  "tummy",
                  "ear",
                  "throat",
                  "tooth",
                  "head"
                ]
              }
            },
            {
              "front": "You fell down and your arm hurts. The doctor asks you about it.",
              "back": "“It hurts right here.”",
              "act": "Point to the spot on your arm.",
              "say": true
            },
            {
              "front": "A friend offers you a gummy that looks like candy. It is medicine.",
              "back": "“I need to ask Mom first.”",
              "act": "Don’t eat it. Go ask Mom.",
              "say": true,
              "alts": [
                {
                  "front": "You find {thing}. You want to try some.",
                  "act": "Don’t touch. Go tell Mom."
                },
                {
                  "front": "A big kid at school offers you a pill.",
                  "act": "Say no. Tell your teacher."
                }
              ],
              "slots": {
                "thing": [
                  "a bottle of pills",
                  "cough syrup",
                  "vitamin gummies"
                ]
              }
            },
            {
              "front": "Your friend says, “Take one of my pills. It will make you feel better.”",
              "back": "“I need to ask Mom first.”",
              "act": "Don’t take it. Tell your grown-up.",
              "say": true
            }
          ]
        },
        {
          "steps": [
            {
              "type": "narrative",
              "illustration": "dentist-sounds",
              "kicker": "Step 1",
              "text": "At the dentist, Alex hears a buzzing tool sound from another room and feels overwhelmed by the bright light and new sounds.",
              "cta": "story_next"
            },
            {
              "type": "decision",
              "illustration": "dentist-sounds",
              "kicker": "What should Alex do?",
              "text": "The sounds and light feel like too much. What should Alex do?",
              "choices": [
                {
                  "text": "Cover ears and refuse to sit in the chair.",
                  "correct": false,
                  "outcome": [
                    "Alex covers both ears and won’t sit in the dentist chair.",
                    "The dentist can’t check Alex’s teeth, and the visit stops.",
                    "Mom has to make a new appointment, and they go home with Alex’s teeth still not checked."
                  ],
                  "feedback": "It’s okay to feel overwhelmed, but there’s a way to get things adjusted instead of refusing entirely."
                },
                {
                  "text": "Tell the dentist the sounds or light feel too much, and ask if anything can be adjusted or explained first.",
                  "correct": true,
                  "feedback": "Yes! Telling the dentist what feels like too much, and asking questions, can really help."
                }
              ]
            },
            {
              "type": "dialogue",
              "illustration": "dentist-sounds",
              "lines": [
                {
                  "speaker": "Alex",
                  "text": "That sound is really loud. Can you tell me what you’re going to do before you do it?"
                },
                {
                  "speaker": "Dentist",
                  "text": "Sure, I’ll always tell you the next step before I start."
                }
              ],
              "choices": [
                {
                  "text": "Alex should have just endured it without saying anything.",
                  "correct": false,
                  "outcome": [
                    "Alex decides to stay quiet next time, even when sounds feel too loud.",
                    "The buzzing and bright light keep going, and Alex starts squirming in the chair.",
                    "The dentist doesn’t know why, so the cleaning keeps stopping and takes much longer."
                  ],
                  "feedback": "Speaking up about what felt like too much helped a lot."
                },
                {
                  "text": "Asking the dentist to explain each step first was a great idea.",
                  "correct": true,
                  "feedback": "Yes! Asking the dentist to explain each step was a great idea."
                }
              ]
            },
            {
              "type": "narrative",
              "illustration": "dentist-explain",
              "kicker": "Step 2",
              "text": "The dentist explains each tool before using it — “this one counts your teeth,” “this one sprays a little water” — and Alex feels much calmer knowing what’s coming.",
              "cta": "story_next"
            },
            {
              "type": "decision",
              "illustration": "dentist-explain",
              "kicker": "One more check",
              "text": "Is it okay to ask the dentist to slow down or pause?",
              "choices": [
                {
                  "text": "No, once it starts you have to keep going no matter what.",
                  "correct": false,
                  "outcome": [
                    "Alex believes there’s no way to pause once the dentist starts.",
                    "When something feels like too much, Alex holds it in instead of raising a hand.",
                    "Alex grips the chair and pulls away, so the dentist has to stop without knowing why."
                  ],
                  "feedback": "That’s not true — you can ask to pause or slow down at almost any point."
                },
                {
                  "text": "Yes, you can raise your hand or say “wait” to pause almost any time.",
                  "correct": true,
                  "feedback": "Exactly! You have a lot more say in the visit than it might feel like."
                }
              ]
            },
            {
              "type": "dialogue",
              "illustration": "dentist-explain",
              "lines": [
                {
                  "speaker": "Dentist",
                  "text": "Raise your hand any time you want to pause, okay?"
                },
                {
                  "speaker": "Alex",
                  "text": "Okay, that makes me feel a lot better."
                }
              ],
              "choices": [
                {
                  "text": "Alex shouldn’t rely on a pause signal.",
                  "correct": false,
                  "outcome": [
                    "Alex decides not to use the pause signal.",
                    "When the water spray feels strange, Alex keeps quiet and tenses up.",
                    "Alex jerks away, water sprays everywhere, and the dentist has to stop without knowing Alex needed a moment."
                  ],
                  "feedback": "A pause signal is a helpful tool Alex can use anytime."
                },
                {
                  "text": "Having a pause signal made Alex feel a lot better.",
                  "correct": true,
                  "feedback": "Yes! Having a pause signal made Alex feel a lot better."
                }
              ],
              "replySpeaker": "Dentist"
            },
            {
              "type": "decision",
              "illustration": "dentist-explain",
              "kicker": "One more check",
              "text": "At the end, the dentist says, “Next time, we will take pictures of your teeth.” Alex starts to worry about what that will be like. What can Alex do?",
              "choices": [
                {
                  "text": "Decide to skip the next visit.",
                  "correct": false,
                  "outcome": [
                    "Alex does not go to the next visit.",
                    "Alex’s teeth do not get checked.",
                    "The worry is still there."
                  ],
                  "feedback": "Checkups keep your teeth healthy. Ask questions about what worries you instead of skipping the visit."
                },
                {
                  "text": "Keep the worry a secret until next time.",
                  "correct": false,
                  "outcome": [
                    "Alex worries about the pictures for weeks.",
                    "At the next visit, the pictures feel like a surprise.",
                    "Alex feels overwhelmed again."
                  ],
                  "feedback": "It helps to ask ahead. Tell the dentist or your grown-up what worries you."
                },
                {
                  "text": "Ask the dentist to explain how the tooth pictures work.",
                  "correct": true,
                  "feedback": "Yes — asking what will happen ahead of time helps the next visit feel less surprising."
                }
              ]
            },
            {
              "type": "matching",
              "illustration": "dentist-explain",
              "kicker": "Match them up!",
              "text": "Tap an idea on the left, then tap what it means on the right.",
              "pairs": [
                {
                  "left": "Tell-then-show tool",
                  "right": "Helps a visit feel less surprising"
                },
                {
                  "left": "A pause signal like raising your hand",
                  "right": "A way to ask for a break during a procedure"
                },
                {
                  "left": "Saying a sound or light feels like too much",
                  "right": "A helpful thing to tell the dentist, not something to hide"
                }
              ]
            }
          ],
          "recap": [
            "You can tell the dentist or doctor if a sound, light, or feeling seems like too much.",
            "Asking them to explain each step before it happens can help a lot.",
            "You can usually ask to pause or slow down, like by raising your hand.",
            "Having a pause signal ahead of time can make a visit feel less scary.",
            "Feeling overwhelmed is worth saying out loud, not just pushing through quietly."
          ],
          "flashcards": [
            {
              "front": "The dentist picks up a tool you’ve never seen.",
              "back": "“Can you tell me what you’re going to do first?”",
              "act": "Listen as they explain. Then let them start.",
              "say": true,
              "alts": [
                "The nurse picks up {thing}.",
                "The doctor says, “Okay, let’s get started.” You don’t know what’s next."
              ],
              "slots": {
                "thing": [
                  "a blood pressure cuff",
                  "a thermometer",
                  "a little light",
                  "a cotton swab"
                ]
              }
            },
            {
              "front": "You hear a buzzing tool at the dentist and feel nervous.",
              "back": "“Can you tell me what you’re going to do first?”",
              "act": "Listen to the answer, then take a deep breath.",
              "say": true
            },
            {
              "front": "The dentist light is very bright in your eyes.",
              "back": "“This feels like too much. Can we change it?”",
              "act": "Ask for sunglasses or for the light to move.",
              "say": true,
              "alts": [
                {
                  "front": "The buzzing sound at the dentist hurts your ears.",
                  "act": "Ask if you can wear headphones."
                },
                {
                  "front": "The paper gown at the {place} feels very scratchy.",
                  "act": "Ask if there is something softer to wear."
                },
                {
                  "front": "The waiting room is loud and crowded.",
                  "act": "Ask if you can wait in a quieter spot."
                }
              ],
              "slots": {
                "place": [
                  "doctor’s office",
                  "hospital"
                ]
              }
            },
            {
              "front": "The dentist chair tips back fast, and it feels scary.",
              "back": "“This feels like too much. Can we change it?”",
              "act": "Ask them to move the chair slowly.",
              "say": true
            },
            {
              "front": "The dentist is cleaning your teeth, and you need to stop.",
              "back": "“Wait, please. I need a short break.”",
              "act": "Raise your hand, like you planned, and say it.",
              "say": true,
              "alts": [
                {
                  "front": "During your {visit}, you start to feel overwhelmed.",
                  "act": "Raise your hand or say it. Then take a deep breath."
                }
              ],
              "slots": {
                "visit": [
                  "eye exam",
                  "hearing test",
                  "teeth cleaning",
                  "checkup"
                ]
              }
            },
            {
              "front": "The nurse is getting ready to give you a shot, and you feel very scared.",
              "back": "“Wait, please. I need a short break.”",
              "act": "Take three slow breaths. Then tell the nurse when you’re ready.",
              "say": true
            },
            {
              "front": "A classmate offers you a pill for your headache.",
              "back": "“I only take medicine from a grown-up I trust.”",
              "act": "Say no. Tell the school nurse or your parent.",
              "say": true,
              "alts": [
                "{who} offers you {what}."
              ],
              "slots": {
                "who": [
                  "A friend",
                  "A friend’s older sister",
                  "A kid on the bus"
                ],
                "what": [
                  "a pill",
                  "some of their cough medicine",
                  "a gummy from their medicine bottle"
                ]
              }
            },
            {
              "front": "Your stomach hurts at a sleepover. Your friend says, “Just take my medicine.”",
              "back": "“I only take medicine from a grown-up I trust.”",
              "act": "Tell the grown-up in charge, or call your parent.",
              "say": true
            }
          ]
        },
        {
          "steps": [
            {
              "type": "narrative",
              "illustration": "doctor-rash",
              "kicker": "Step 1",
              "text": "At a checkup, the doctor says they need to check a rash on Alex’s back, which is under Alex’s shirt. Alex feels unsure because this connects to what Alex learned about body boundaries.",
              "cta": "story_next"
            },
            {
              "type": "decision",
              "illustration": "doctor-rash",
              "kicker": "What should Alex do?",
              "text": "The doctor needs to check under Alex’s shirt for a health reason. What should Alex do?",
              "choices": [
                {
                  "text": "Refuse completely and not let the doctor look, even with Mom there.",
                  "correct": false,
                  "outcome": [
                    "Alex refuses to let the doctor look, even with Mom right there.",
                    "The doctor can’t check the rash, so they can’t figure out how to treat it.",
                    "The rash keeps itching and bothering Alex, and they have to come back for another visit."
                  ],
                  "feedback": "This is one of the times medical touch is okay — but it’s still fair to ask questions about it first."
                },
                {
                  "text": "Ask why the doctor needs to check there, and make sure Mom stays in the room.",
                  "correct": true,
                  "feedback": "Yes! Asking why, and having your trusted adult stay in the room, is exactly how to handle this kind of moment."
                }
              ]
            },
            {
              "type": "dialogue",
              "illustration": "doctor-rash",
              "lines": [
                {
                  "speaker": "Alex",
                  "text": "Why do you need to check there, and can Mom stay?"
                },
                {
                  "speaker": "Doctor",
                  "text": "I need to look at the rash to help it get better, and yes, Mom can absolutely stay right here."
                }
              ],
              "choices": [
                {
                  "text": "Alex shouldn’t have asked why.",
                  "correct": false,
                  "outcome": [
                    "Alex decides asking why was rude and stops asking questions.",
                    "At the next appointment, Alex goes along with things without understanding them.",
                    "When a nurse does something Alex doesn’t understand, Alex doesn’t ask, so Alex can’t tell if it’s okay or not."
                  ],
                  "feedback": "Asking why is always a fair question to ask."
                },
                {
                  "text": "Asking why and asking Mom to stay was exactly right.",
                  "correct": true,
                  "feedback": "Yes! Asking why and asking Mom to stay was exactly right."
                }
              ]
            },
            {
              "type": "narrative",
              "illustration": "doctor-explained",
              "kicker": "Step 2",
              "text": "The doctor explains everything before checking, Mom stays in the room, and it’s over quickly. Alex remembers this felt different from a warning-sign touch.",
              "cta": "story_next"
            },
            {
              "type": "decision",
              "illustration": "doctor-explained",
              "kicker": "One more check",
              "text": "What makes this kind of medical touch different from a warning-sign touch covered in Body Boundaries?",
              "choices": [
                {
                  "text": "Nothing — all touch from any adult should be treated the exact same way.",
                  "correct": false,
                  "outcome": [
                    "Alex believes all touch from any adult should be treated the exact same way.",
                    "Alex panics whenever a doctor or nurse needs to check anything, even with Mom there.",
                    "Checkups become stressful, and it gets harder for Alex to notice what a real warning sign looks like."
                  ],
                  "feedback": "There is a real difference to notice here."
                },
                {
                  "text": "It’s explained ahead of time, has a real health reason, and a trusted adult is there or told about it.",
                  "correct": true,
                  "feedback": "Exactly! Those three things make medical touch different from a warning-sign touch."
                }
              ]
            },
            {
              "type": "dialogue",
              "illustration": "doctor-explained",
              "lines": [
                {
                  "speaker": "Mom",
                  "text": "How did that feel?"
                },
                {
                  "speaker": "Alex",
                  "text": "A little strange, but okay, since you explained it and stayed with me."
                }
              ],
              "choices": [
                {
                  "text": "Alex should have felt exactly the same as a warning-sign moment.",
                  "correct": false,
                  "outcome": [
                    "Alex decides this checkup should have felt just like a warning-sign moment.",
                    "Alex starts refusing to go into the exam room at every visit, even when everything is explained.",
                    "Mom has to reschedule visits again and again, and Alex treats every normal exam like a warning sign."
                  ],
                  "feedback": "This moment was explained and had a trusted adult present, which makes it different."
                },
                {
                  "text": "It was different because it was explained and Mom stayed.",
                  "correct": true,
                  "feedback": "Yes! It was different because it was explained and Mom stayed."
                }
              ],
              "replySpeaker": "Mom"
            },
            {
              "type": "sequence",
              "illustration": "doctor-explained",
              "kicker": "What comes next?",
              "stepsSoFar": [
                "The doctor needed to check a rash under Alex’s shirt.",
                "Alex asked why, and asked Mom to stay in the room.",
                "The doctor explained everything and it was over quickly."
              ],
              "text": "Later, Alex feels a sharp pinch from a routine shot the nurse didn’t fully explain first. What should Alex do?",
              "choices": [
                {
                  "text": "Stay quiet since it’s a doctor’s office, so anything goes.",
                  "correct": false,
                  "outcome": [
                    "Alex stays quiet about the pinch, thinking anything goes at a doctor’s office.",
                    "Alex leaves without knowing what the shot was for, and nobody explains why the arm is sore.",
                    "Next time something hurts at a checkup, Alex stays quiet again, so the doctor never hears about it."
                  ],
                  "feedback": "Even at a checkup, it’s always okay to say if something hurts or feels wrong — that’s true no matter where you are."
                },
                {
                  "text": "Say “ouch, that hurt” and ask what it was for, since it’s always okay to speak up, even during a checkup.",
                  "correct": true,
                  "feedback": "Yes! It’s always okay to speak up, even during a checkup."
                }
              ]
            }
          ],
          "recap": [
            "Medical touch is usually okay when it’s explained, has a real health reason, and a trusted adult is there or told about it.",
            "It’s always fair to ask “why” before a doctor or dentist checks something.",
            "Having your trusted adult stay in the room is something you can ask for.",
            "Even during a checkup, it’s always okay to say if something hurts or feels wrong.",
            "Medical touch and a warning-sign touch feel different for real reasons, not just by chance."
          ],
          "flashcards": [
            {
              "front": "The doctor says they need to look at a rash under your shirt.",
              "back": "“Why do you need to check there?”",
              "act": "Listen to the reason. Ask for your parent to stay in the room.",
              "say": true,
              "alts": [
                "The doctor says they need to check your {part}.",
                {
                  "front": "A nurse starts to lift your sleeve without saying why.",
                  "act": "Ask why, and wait for them to explain."
                }
              ],
              "slots": {
                "part": [
                  "back",
                  "chest",
                  "stomach",
                  "feet"
                ]
              }
            },
            {
              "front": "At a sports physical, the doctor says they need to check your spine.",
              "back": "“Why do you need to check there?”",
              "act": "Ask why. Make sure a parent or nurse is in the room.",
              "say": true
            },
            {
              "front": "The doctor needs to check under your shirt.",
              "back": "“Can my mom or dad stay in the room?”",
              "act": "Wait for your parent to come in before the exam starts.",
              "say": true,
              "alts": [
                "The nurse says, “We’re going to {what} now.”",
                {
                  "front": "You feel uneasy being alone with a new doctor.",
                  "act": "Ask for a parent or a nurse to be there too."
                }
              ],
              "slots": {
                "what": [
                  "check your skin",
                  "listen to your heart and lungs",
                  "look at your back"
                ]
              }
            },
            {
              "front": "The doctor asks your parent to step out for part of the visit.",
              "back": "“Can my mom or dad stay in the room?”",
              "act": "It’s okay to ask. If your parent steps out, you can ask for a nurse to stay.",
              "say": true
            },
            {
              "front": "The nurse gives you a shot without telling you first. It pinches.",
              "back": "“Ouch, that hurt. What was that for?”",
              "act": "Wait for the answer. It’s always okay to speak up.",
              "say": true,
              "alts": [
                "During {what}, you feel a sharp pinch nobody warned you about."
              ],
              "slots": {
                "what": [
                  "a blood test",
                  "a shot",
                  "a dental cleaning",
                  "an allergy test"
                ]
              }
            },
            {
              "front": "The dentist pokes your gum and it hurts, but they don’t say why.",
              "back": "“Ouch, that hurt. What was that for?”",
              "act": "Raise your hand, then say it.",
              "say": true
            },
            {
              "front": "A friend offers you one of their prescription pills to help you focus.",
              "back": "“No. I don’t take medicine that isn’t mine.”",
              "act": "Say no. Talk to a parent or doctor if you need help.",
              "say": true,
              "alts": [
                "Someone at {place} offers you a pill to {why}."
              ],
              "slots": {
                "place": [
                  "school",
                  "a party",
                  "practice"
                ],
                "why": [
                  "help you relax",
                  "help you sleep",
                  "help with pain"
                ]
              }
            },
            {
              "front": "Your friend says, “It’s just my sleep medicine. It’s safe.”",
              "back": "“No. I don’t take medicine that isn’t mine.”",
              "act": "Say no, and tell a trusted adult.",
              "say": true
            },
            {
              "front": "You started a new medicine, and now you feel dizzy.",
              "back": "“This medicine is making me feel strange.”",
              "act": "Tell a parent or your doctor today.",
              "say": true,
              "alts": [
                "After taking your new medicine, you {what}."
              ],
              "slots": {
                "what": [
                  "get an itchy rash",
                  "feel sick to your stomach",
                  "feel very sleepy at school"
                ]
              }
            },
            {
              "front": "At a follow-up visit, the doctor asks how your new medicine is going.",
              "back": "“This medicine is making me feel strange.”",
              "act": "Tell the doctor what you noticed and when it started.",
              "say": true
            }
          ]
        }
      ]
    },
    "flashcards": [
      {
        "front": "What can help a checkup feel less scary?",
        "back": "Asking what will happen ahead of time and bringing something comforting."
      },
      {
        "front": "A sound or light at the dentist feels like too much. What should you do?",
        "back": "Tell the dentist — they can adjust or explain what’s happening."
      },
      {
        "front": "Can you ask to pause during a checkup or dental visit?",
        "back": "Yes, almost always — like by raising your hand."
      },
      {
        "front": "What three things make medical touch different from a warning-sign touch?",
        "back": "It’s explained ahead of time, has a real health reason, and a trusted adult is there or told about it."
      },
      {
        "front": "Is it okay to ask “why” before a doctor checks something?",
        "back": "Yes — it’s always fair to ask why."
      },
      {
        "front": "You feel a pinch during a shot and it hurts. What should you do?",
        "back": "Say it hurt and ask what it was for — it’s always okay to speak up."
      }
    ],
    "video": {
      "youtubeId": "-Z2sggwJRZQ",
      "title": "Going to the doctor or dentist",
      "checkpoints": [
        {
          "time": 20,
          "question": "The character feels nervous about a checkup. What can help?",
          "choices": [
            {
              "text": "Asking what will happen ahead of time.",
              "correct": true
            },
            {
              "text": "Refusing to go in at all.",
              "correct": false
            }
          ]
        },
        {
          "time": 50,
          "question": "A doctor needs to check something private for a health reason. What should the character do?",
          "choices": [
            {
              "text": "Ask why, and have a trusted adult stay in the room.",
              "correct": true
            },
            {
              "text": "Just refuse no matter what.",
              "correct": false
            }
          ]
        }
      ]
    }
  },
  "es": {
    "title": "Ir al médico o al dentista",
    "tagline": "Qué esperar en los chequeos, y cómo está bien hacer preguntas.",
    "practicePrompt": "Esta semana, practica con un adulto: piensa en una pregunta que podrías hacerle a un médico o dentista en tu próxima visita.",
    "story": {
      "levels": [
        {
          "steps": [
            {
              "type": "narrative",
              "illustration": "doctor-waiting",
              "kicker": "Paso 1",
              "text": "Alex tiene un chequeo en el consultorio del médico hoy. La sala de espera tiene un juguete nuevo que Alex no había visto antes, pero Alex no sabe bien cómo será la visita.",
              "cta": "story_next"
            },
            {
              "type": "decision",
              "illustration": "doctor-waiting",
              "kicker": "¿Qué debería hacer Alex?",
              "text": "La visita le da un poco de miedo porque Alex no sabe bien qué pasará. ¿Qué debería hacer Alex?",
              "choices": [
                {
                  "text": "Negarse por completo a entrar al consultorio.",
                  "correct": false,
                  "outcome": [
                    "Alex no quiere entrar al consultorio.",
                    "El médico tiene que esperar. Mamá también.",
                    "El médico atiende a otros niños. Alex tiene que volver otro día."
                  ],
                  "feedback": "Está bien sentir nervios, pero hay formas de sentir más calma en vez de negarse a entrar."
                },
                {
                  "text": "Preguntarle a un adulto qué va a pasar, y traer algo que dé consuelo, como un juguete favorito.",
                  "correct": true,
                  "feedback": "¡Sí! Preguntar qué esperar y traer algo que dé consuelo puede ayudar a que una visita dé menos miedo."
                }
              ]
            },
            {
              "type": "dialogue",
              "illustration": "doctor-waiting",
              "lines": [
                {
                  "speaker": "Alex",
                  "text": "¿Qué va a pasar en mi chequeo?"
                },
                {
                  "speaker": "Mamá",
                  "text": "El médico revisará tus oídos, escuchará tu corazón, y medirá tu estatura. No dolerá."
                }
              ],
              "choices": [
                {
                  "text": "Alex debería haber esperado para que fuera una sorpresa.",
                  "correct": false,
                  "outcome": [
                    "Alex piensa: “La próxima vez, no voy a preguntar.”",
                    "En la próxima visita, el médico hace algo nuevo.",
                    "Alex no sabía que venía, brinca, y el médico tiene que parar y empezar otra vez."
                  ],
                  "feedback": "Preguntar de antemano ayuda a que una visita dé menos miedo que llevarse una sorpresa."
                },
                {
                  "text": "Preguntar qué pasaría de antemano fue una buena idea.",
                  "correct": true,
                  "feedback": "¡Sí! Preguntar de antemano fue una buena idea."
                }
              ]
            },
            {
              "type": "narrative",
              "illustration": "doctor-checkup",
              "kicker": "Paso 2",
              "text": "El médico usa una lucecita para ver los oídos de Alex y un estetoscopio para escuchar el corazón de Alex, con Mamá ahí presente todo el tiempo.",
              "cta": "story_next"
            },
            {
              "type": "decision",
              "illustration": "doctor-checkup",
              "kicker": "Una pregunta más",
              "text": "Si algo le incomoda durante el chequeo, ¿qué puede hacer Alex?",
              "choices": [
                {
                  "text": "Quedarse en silencio y esperar que termine pronto.",
                  "correct": false,
                  "outcome": [
                    "Alex se queda en silencio y sin moverse.",
                    "La parte que se siente mal sigue.",
                    "Nadie lo sabe, así que el médico no para ni va más despacio."
                  ],
                  "feedback": "No tienes que esperar en silencio — puedes decir algo o pedir un descanso corto."
                },
                {
                  "text": "Decírselo al médico o al adulto de confianza en la sala, o pedir un descanso corto.",
                  "correct": true,
                  "feedback": "¡Sí! Siempre está bien hablar o pedir un descanso durante un chequeo."
                }
              ]
            },
            {
              "type": "dialogue",
              "illustration": "doctor-checkup",
              "lines": [
                {
                  "speaker": "Alex",
                  "text": "¿Me da un momento antes de la siguiente parte?"
                },
                {
                  "speaker": "Médico",
                  "text": "Claro, tómate tu tiempo."
                }
              ],
              "choices": [
                {
                  "text": "Alex no debería haber pedido un descanso.",
                  "correct": false,
                  "outcome": [
                    "Alex piensa que pedir un descanso estuvo mal.",
                    "La próxima vez, Alex no pide uno, aunque sea demasiado.",
                    "Alex empieza a llorar, y el médico tiene que parar el chequeo."
                  ],
                  "feedback": "Pedir un descanso siempre está bien durante un chequeo."
                },
                {
                  "text": "Pedir un descanso corto fue una buena decisión.",
                  "correct": true,
                  "feedback": "¡Sí! Pedir un descanso corto fue una buena decisión."
                }
              ],
              "replySpeaker": "Médico"
            },
            {
              "type": "decision",
              "illustration": "doctor-checkup",
              "kicker": "Una pregunta más",
              "text": "El médico muestra un palito plano y dice: “Ahora voy a ver tu boca.” Alex no sabe para qué es el palito. ¿Qué puede hacer Alex?",
              "choices": [
                {
                  "text": "Cerrar la boca fuerte y voltear la cara.",
                  "correct": false,
                  "outcome": [
                    "Alex voltea la cara con la boca bien cerrada.",
                    "El médico no puede revisar la garganta de Alex.",
                    "Alex todavía no sabe para qué es el palito."
                  ],
                  "feedback": "Cuando tienes dudas, puedes preguntar: “¿Para qué es eso?” El médico te lo dirá."
                },
                {
                  "text": "Preguntar: “¿Para qué es ese palito?”",
                  "correct": true,
                  "feedback": "Sí — preguntar para qué es algo ayuda a que un chequeo dé menos miedo."
                }
              ]
            },
            {
              "type": "matching",
              "illustration": "doctor-checkup",
              "kicker": "¡Empareja!",
              "text": "Toca una idea a la izquierda, y luego toca lo que significa a la derecha.",
              "pairs": [
                {
                  "left": "Adulto de confianza en la sala",
                  "right": "Hace que el contacto de un chequeo sea diferente de un contacto de señal de advertencia"
                },
                {
                  "left": "Preguntar qué pasará",
                  "right": "Ayuda a que una visita dé menos miedo"
                },
                {
                  "left": "Pedir un descanso corto",
                  "right": "Algo que siempre puedes hacer en un chequeo"
                }
              ]
            }
          ],
          "recap": [
            "Es normal sentir nervios por un chequeo, y hay formas de sentir más calma.",
            "Preguntar qué pasará de antemano puede ayudar.",
            "Que un adulto de confianza esté en la sala es parte de lo que hace diferente el contacto de un chequeo de una señal de advertencia.",
            "Siempre puedes hablar o pedir un descanso corto si algo te incomoda.",
            "Traer algo que dé consuelo, como un juguete favorito, también está bien."
          ],
          "flashcards": [
            {
              "front": "Hoy vas al médico. Tienes nervios.",
              "back": "“¿Qué va a pasar hoy?”",
              "act": "Pregúntale a mamá o a papá. Lleva tu juguete favorito.",
              "say": true,
              "alts": [
                "Estás en la sala de espera {place}. No sabes qué va a pasar.",
                "Hoy tienes {visit}. Tienes un poco de miedo."
              ],
              "slots": {
                "place": [
                  "del médico",
                  "del dentista"
                ],
                "visit": [
                  "un chequeo",
                  "una cita con el dentista",
                  "un examen de la vista"
                ]
              }
            },
            {
              "front": "La enfermera dice tu nombre. No sabes qué esperar.",
              "back": "“¿Qué va a pasar hoy?”",
              "act": "Pregúntale a tu adulto. Tómale la mano.",
              "say": true
            },
            {
              "front": "El médico te está revisando los oídos. Es demasiado para ti.",
              "back": "“Necesito un descanso, por favor.”",
              "act": "Díselo al médico. Descansa un poquito y luego intenta otra vez.",
              "say": true,
              "alts": [
                "En tu chequeo, {what}."
              ],
              "slots": {
                "what": [
                  "la luz es demasiado brillante",
                  "el estetoscopio frío se siente raro",
                  "hay demasiado ruido en el cuarto",
                  "te cuesta estar sin moverte"
                ]
              }
            },
            {
              "front": "El dentista te está limpiando los dientes. Necesitas parar un momento.",
              "back": "“Necesito un descanso, por favor.”",
              "act": "Levanta la mano y luego dilo.",
              "say": true
            },
            {
              "front": "El médico te pregunta: “¿Dónde te duele?”",
              "back": "“Me duele aquí.”",
              "act": "Señala el lugar que te duele.",
              "say": true,
              "alts": [
                {
                  "front": "Te duele {part}. Mamá te pregunta: “¿Qué tienes?”",
                  "act": "Señala dónde te duele."
                },
                "La enfermera te pregunta: “¿Me enseñas dónde te duele?”"
              ],
              "slots": {
                "part": [
                  "la panza",
                  "el oído",
                  "la garganta",
                  "una muela",
                  "la cabeza"
                ]
              }
            },
            {
              "front": "Te caíste y te duele el brazo. El médico te pregunta qué pasó.",
              "back": "“Me duele aquí.”",
              "act": "Señala el lugar en tu brazo.",
              "say": true
            },
            {
              "front": "Un amigo te ofrece una gomita que parece dulce. Es medicina.",
              "back": "“Primero le pregunto a mamá.”",
              "act": "No te la comas. Ve a preguntarle a mamá.",
              "say": true,
              "alts": [
                {
                  "front": "Encuentras {thing}. Quieres probar.",
                  "act": "No toques nada. Ve a avisarle a mamá."
                },
                {
                  "front": "Un niño grande de la escuela te ofrece una pastilla.",
                  "act": "Di que no. Avísale a tu maestra."
                }
              ],
              "slots": {
                "thing": [
                  "un frasco de pastillas",
                  "jarabe para la tos",
                  "gomitas de vitaminas"
                ]
              }
            },
            {
              "front": "Tu amiga te dice: “Tómate una de mis pastillas. Te vas a sentir mejor.”",
              "back": "“Primero le pregunto a mamá.”",
              "act": "No te la tomes. Avísale a tu adulto.",
              "say": true
            }
          ]
        },
        {
          "steps": [
            {
              "type": "narrative",
              "illustration": "dentist-sounds",
              "kicker": "Paso 1",
              "text": "En el dentista, Alex escucha el zumbido de una herramienta en otro cuarto, y la luz brillante y los sonidos nuevos le resultan abrumadores.",
              "cta": "story_next"
            },
            {
              "type": "decision",
              "illustration": "dentist-sounds",
              "kicker": "¿Qué debería hacer Alex?",
              "text": "Los sonidos y la luz son demasiado para Alex. ¿Qué debería hacer Alex?",
              "choices": [
                {
                  "text": "Cubrirse los oídos y negarse a sentarse en la silla.",
                  "correct": false,
                  "outcome": [
                    "Alex se cubre los oídos y no se quiere sentar en la silla.",
                    "El dentista no puede revisar los dientes de Alex, y la visita se detiene.",
                    "Mamá tiene que hacer otra cita, y se van a casa sin que revisen los dientes de Alex."
                  ],
                  "feedback": "Está bien sentir que todo es demasiado, pero hay una manera de ajustar las cosas en vez de negarse por completo."
                },
                {
                  "text": "Decirle al dentista que los sonidos o la luz son demasiado, y preguntar si algo se puede ajustar o explicar primero.",
                  "correct": true,
                  "feedback": "¡Sí! Decirle al dentista lo que es demasiado, y hacer preguntas, puede ayudar mucho."
                }
              ]
            },
            {
              "type": "dialogue",
              "illustration": "dentist-sounds",
              "lines": [
                {
                  "speaker": "Alex",
                  "text": "Ese sonido es muy fuerte. ¿Me puede decir qué va a hacer antes de hacerlo?"
                },
                {
                  "speaker": "Dentista",
                  "text": "Claro, siempre te diré el siguiente paso antes de empezar."
                }
              ],
              "choices": [
                {
                  "text": "Alex debería haberlo soportado sin decir nada.",
                  "correct": false,
                  "outcome": [
                    "Alex decide no decir nada la próxima vez, aunque los sonidos sean muy fuertes.",
                    "El zumbido y la luz brillante siguen, y Alex empieza a moverse en la silla.",
                    "El dentista no sabe por qué, así que la limpieza se detiene una y otra vez y tarda mucho más."
                  ],
                  "feedback": "Hablar sobre lo que era demasiado ayudó mucho."
                },
                {
                  "text": "Pedirle al dentista que explicara cada paso fue una gran idea.",
                  "correct": true,
                  "feedback": "¡Sí! Pedirle al dentista que explicara cada paso fue una gran idea."
                }
              ]
            },
            {
              "type": "narrative",
              "illustration": "dentist-explain",
              "kicker": "Paso 2",
              "text": "El dentista explica cada herramienta antes de usarla — “esta cuenta tus dientes”, “esta rocía un poco de agua” — y Alex siente mucha más calma al saber qué viene.",
              "cta": "story_next"
            },
            {
              "type": "decision",
              "illustration": "dentist-explain",
              "kicker": "Una pregunta más",
              "text": "¿Está bien pedirle al dentista que vaya más despacio o que se detenga?",
              "choices": [
                {
                  "text": "No, una vez que empieza tienes que seguir pase lo que pase.",
                  "correct": false,
                  "outcome": [
                    "Alex cree que no hay forma de pausar una vez que el dentista empieza.",
                    "Cuando algo es demasiado, Alex se aguanta en vez de levantar la mano.",
                    "Alex aprieta la silla y se echa para atrás, así que el dentista tiene que parar sin saber por qué."
                  ],
                  "feedback": "Eso no es cierto — puedes pedir una pausa o que vaya más despacio casi en cualquier momento."
                },
                {
                  "text": "Sí, puedes levantar la mano o decir “espera” para pausar casi en cualquier momento.",
                  "correct": true,
                  "feedback": "¡Exacto! Tienes mucho más control sobre la visita de lo que parece."
                }
              ]
            },
            {
              "type": "dialogue",
              "illustration": "dentist-explain",
              "lines": [
                {
                  "speaker": "Dentista",
                  "text": "Levanta la mano cuando quieras pausar, ¿está bien?"
                },
                {
                  "speaker": "Alex",
                  "text": "Está bien, eso me hace sentir mucho mejor."
                }
              ],
              "choices": [
                {
                  "text": "Alex no debería confiar en una señal de pausa.",
                  "correct": false,
                  "outcome": [
                    "Alex decide no usar la señal de pausa.",
                    "Cuando el rocío de agua se siente raro, Alex no dice nada y se le tensa el cuerpo.",
                    "Alex se mueve de golpe, el agua salpica por todos lados, y el dentista tiene que parar sin saber que Alex necesitaba un momento."
                  ],
                  "feedback": "Una señal de pausa es una herramienta útil que Alex puede usar en cualquier momento."
                },
                {
                  "text": "Tener una señal de pausa hizo que Alex se sintiera mucho mejor.",
                  "correct": true,
                  "feedback": "¡Sí! Tener una señal de pausa hizo que Alex se sintiera mucho mejor."
                }
              ],
              "replySpeaker": "Dentista"
            },
            {
              "type": "decision",
              "illustration": "dentist-explain",
              "kicker": "Una pregunta más",
              "text": "Al final, el dentista dice: “La próxima vez, vamos a tomar fotos de tus dientes.” Alex empieza a preocuparse por cómo será eso. ¿Qué puede hacer Alex?",
              "choices": [
                {
                  "text": "Decidir no ir a la próxima visita.",
                  "correct": false,
                  "outcome": [
                    "Alex no va a la próxima visita.",
                    "Nadie revisa los dientes de Alex.",
                    "La preocupación sigue ahí."
                  ],
                  "feedback": "Los chequeos mantienen sanos tus dientes. Haz preguntas sobre lo que te preocupa en vez de faltar a la visita."
                },
                {
                  "text": "Guardar la preocupación en secreto hasta la próxima vez.",
                  "correct": false,
                  "outcome": [
                    "Alex se preocupa por las fotos durante semanas.",
                    "En la próxima visita, las fotos son una sorpresa.",
                    "Todo vuelve a resultarle abrumador a Alex."
                  ],
                  "feedback": "Ayuda preguntar de antemano. Dile al dentista o a tu adulto lo que te preocupa."
                },
                {
                  "text": "Pedirle al dentista que explique cómo se toman las fotos de los dientes.",
                  "correct": true,
                  "feedback": "Sí — preguntar qué pasará de antemano ayuda a que la próxima visita sea menos sorpresiva."
                }
              ]
            },
            {
              "type": "matching",
              "illustration": "dentist-explain",
              "kicker": "¡Empareja!",
              "text": "Toca una idea a la izquierda, y luego toca lo que significa a la derecha.",
              "pairs": [
                {
                  "left": "Explicar antes de mostrar la herramienta",
                  "right": "Ayuda a que una visita se sienta menos sorpresiva"
                },
                {
                  "left": "Una señal de pausa como levantar la mano",
                  "right": "Una forma de pedir un descanso durante un procedimiento"
                },
                {
                  "left": "Decir que un sonido o luz es demasiado",
                  "right": "Algo útil de decirle al dentista, no algo para esconder"
                }
              ]
            }
          ],
          "recap": [
            "Puedes decirle al dentista o al médico si un sonido, una luz, o una sensación parece demasiado.",
            "Pedirles que expliquen cada paso antes de que ocurra puede ayudar mucho.",
            "Casi siempre puedes pedir una pausa o que vayan más despacio, por ejemplo levantando la mano.",
            "Tener una señal de pausa de antemano puede hacer que una visita dé menos miedo.",
            "Vale la pena decir en voz alta cuando algo te abruma, no solo aguantarlo en silencio."
          ],
          "flashcards": [
            {
              "front": "El dentista agarra una herramienta que nunca has visto.",
              "back": "“¿Me puede decir primero qué va a hacer?”",
              "act": "Escucha la explicación. Luego deja que empiece.",
              "say": true,
              "alts": [
                "La enfermera agarra {thing}.",
                "El médico dice: “Bueno, vamos a empezar.” No sabes qué sigue."
              ],
              "slots": {
                "thing": [
                  "el aparato para medir la presión",
                  "un termómetro",
                  "una lucecita",
                  "un hisopo"
                ]
              }
            },
            {
              "front": "Oyes una herramienta que zumba en el dentista y te dan nervios.",
              "back": "“¿Me puede decir primero qué va a hacer?”",
              "act": "Escucha la respuesta y luego respira hondo.",
              "say": true
            },
            {
              "front": "La luz del dentista te da muy fuerte en los ojos.",
              "back": "“Esto es demasiado para mí. ¿Podemos cambiarlo?”",
              "act": "Pide unos lentes oscuros o que muevan la luz.",
              "say": true,
              "alts": [
                {
                  "front": "El zumbido en el dentista te lastima los oídos.",
                  "act": "Pregunta si puedes usar audífonos."
                },
                {
                  "front": "La bata de papel en {place} te pica mucho.",
                  "act": "Pregunta si hay algo más suave que ponerte."
                },
                {
                  "front": "La sala de espera está muy ruidosa y llena de gente.",
                  "act": "Pregunta si puedes esperar en un lugar más tranquilo."
                }
              ],
              "slots": {
                "place": [
                  "el consultorio",
                  "el hospital"
                ]
              }
            },
            {
              "front": "El sillón del dentista se echa para atrás muy rápido, y te da miedo.",
              "back": "“Esto es demasiado para mí. ¿Podemos cambiarlo?”",
              "act": "Pide que muevan el sillón despacio.",
              "say": true
            },
            {
              "front": "El dentista te está limpiando los dientes y necesitas parar.",
              "back": "“Espere, por favor. Necesito un descanso corto.”",
              "act": "Levanta la mano, como lo planeaste, y dilo.",
              "say": true,
              "alts": [
                {
                  "front": "Durante {visit}, empiezas a sentir que es demasiado.",
                  "act": "Levanta la mano o dilo. Luego respira hondo."
                }
              ],
              "slots": {
                "visit": [
                  "tu examen de la vista",
                  "tu prueba de audición",
                  "tu limpieza dental",
                  "tu chequeo"
                ]
              }
            },
            {
              "front": "La enfermera se prepara para ponerte una vacuna, y tienes mucho miedo.",
              "back": "“Espere, por favor. Necesito un descanso corto.”",
              "act": "Respira despacio tres veces. Luego avísale a la enfermera cuando puedas seguir.",
              "say": true
            },
            {
              "front": "Un compañero de clase te ofrece una pastilla para tu dolor de cabeza.",
              "back": "“Solo tomo medicina de un adulto de confianza.”",
              "act": "Di que no. Avísale a la enfermera de la escuela o a tu mamá o papá.",
              "say": true,
              "alts": [
                "{who} te ofrece {what}."
              ],
              "slots": {
                "who": [
                  "Un amigo",
                  "La hermana mayor de tu amiga",
                  "Un niño del autobús"
                ],
                "what": [
                  "una pastilla",
                  "un poco de su jarabe para la tos",
                  "una gomita de su frasco de medicina"
                ]
              }
            },
            {
              "front": "Te duele el estómago en una piyamada. Tu amigo te dice: “Tómate mi medicina.”",
              "back": "“Solo tomo medicina de un adulto de confianza.”",
              "act": "Avísale al adulto a cargo, o llama a tu mamá o papá.",
              "say": true
            }
          ]
        },
        {
          "steps": [
            {
              "type": "narrative",
              "illustration": "doctor-rash",
              "kicker": "Paso 1",
              "text": "En un chequeo, el médico dice que necesita revisar un sarpullido en la espalda de Alex, que está debajo de la camisa de Alex. Alex tiene dudas porque esto se relaciona con lo que Alex aprendió sobre los límites corporales.",
              "cta": "story_next"
            },
            {
              "type": "decision",
              "illustration": "doctor-rash",
              "kicker": "¿Qué debería hacer Alex?",
              "text": "El médico necesita revisar debajo de la camisa de Alex por una razón de salud. ¿Qué debería hacer Alex?",
              "choices": [
                {
                  "text": "Negarse por completo y no dejar que el médico mire, incluso con Mamá ahí.",
                  "correct": false,
                  "outcome": [
                    "Alex se niega a que el médico mire, incluso con Mamá ahí.",
                    "El médico no puede revisar el sarpullido, así que no sabe cómo tratarlo.",
                    "El sarpullido sigue picando y molestando a Alex, y tienen que volver a otra cita."
                  ],
                  "feedback": "Este es uno de los momentos en que el contacto médico está bien — pero sigue siendo justo hacer preguntas al respecto primero."
                },
                {
                  "text": "Preguntar por qué el médico necesita revisar ahí, y asegurarse de que Mamá se quede en la sala.",
                  "correct": true,
                  "feedback": "¡Sí! Preguntar por qué, y pedir que tu adulto de confianza se quede en la sala, es justo la manera de manejar este tipo de momento."
                }
              ]
            },
            {
              "type": "dialogue",
              "illustration": "doctor-rash",
              "lines": [
                {
                  "speaker": "Alex",
                  "text": "¿Por qué necesita revisar ahí, y puede quedarse Mamá?"
                },
                {
                  "speaker": "Médico",
                  "text": "Necesito ver el sarpullido para ayudar a que mejore, y sí, Mamá puede quedarse justo aquí."
                }
              ],
              "choices": [
                {
                  "text": "Alex no debería haber preguntado por qué.",
                  "correct": false,
                  "outcome": [
                    "Alex decide que preguntar por qué fue de mala educación y deja de hacer preguntas.",
                    "En la próxima cita, Alex acepta las cosas sin entenderlas.",
                    "Cuando una enfermera hace algo que Alex no entiende, Alex no pregunta, así que no puede saber si está bien o no."
                  ],
                  "feedback": "Siempre es justo preguntar por qué."
                },
                {
                  "text": "Preguntar por qué y pedir que Mamá se quedara fue lo correcto.",
                  "correct": true,
                  "feedback": "¡Sí! Preguntar por qué y pedir que Mamá se quedara fue lo correcto."
                }
              ]
            },
            {
              "type": "narrative",
              "illustration": "doctor-explained",
              "kicker": "Paso 2",
              "text": "El médico explica todo antes de revisar, Mamá se queda en la sala, y termina rápido. Alex recuerda que esto se sintió diferente a un contacto de señal de advertencia.",
              "cta": "story_next"
            },
            {
              "type": "decision",
              "illustration": "doctor-explained",
              "kicker": "Una pregunta más",
              "text": "¿Qué hace que este tipo de contacto médico sea diferente de un contacto de señal de advertencia visto en Límites Corporales?",
              "choices": [
                {
                  "text": "Nada — todo contacto de cualquier adulto debería tratarse exactamente igual.",
                  "correct": false,
                  "outcome": [
                    "Alex cree que todo contacto de cualquier adulto debería tratarse exactamente igual.",
                    "Alex entra en pánico cada vez que un médico o enfermera necesita revisar algo, incluso con Mamá ahí.",
                    "Los chequeos se vuelven estresantes, y a Alex le cuesta más notar cómo se ve una verdadera señal de advertencia."
                  ],
                  "feedback": "Sí hay una diferencia real que notar aquí."
                },
                {
                  "text": "Se explica de antemano, tiene una razón de salud real, y un adulto de confianza está presente o se le avisó.",
                  "correct": true,
                  "feedback": "¡Exacto! Esas tres cosas hacen que el contacto médico sea diferente a un contacto de señal de advertencia."
                }
              ]
            },
            {
              "type": "dialogue",
              "illustration": "doctor-explained",
              "lines": [
                {
                  "speaker": "Mamá",
                  "text": "¿Cómo se sintió eso?"
                },
                {
                  "speaker": "Alex",
                  "text": "Un poco extraño, pero bien, ya que lo explicaste y te quedaste conmigo."
                }
              ],
              "choices": [
                {
                  "text": "Alex debería haberse sentido exactamente igual que en un momento de señal de advertencia.",
                  "correct": false,
                  "outcome": [
                    "Alex decide que este chequeo debería haberse sentido igual que un momento de señal de advertencia.",
                    "Alex empieza a negarse a entrar al consultorio en cada visita, aunque todo se explique.",
                    "Mamá tiene que cambiar las citas una y otra vez, y Alex trata cada revisión normal como una señal de advertencia."
                  ],
                  "feedback": "En este momento se explicó todo y había un adulto de confianza presente, y eso lo hace diferente."
                },
                {
                  "text": "Fue diferente porque se explicó y Mamá se quedó.",
                  "correct": true,
                  "feedback": "¡Sí! Fue diferente porque se explicó y Mamá se quedó."
                }
              ],
              "replySpeaker": "Mamá"
            },
            {
              "type": "sequence",
              "illustration": "doctor-explained",
              "kicker": "¿Qué sigue?",
              "stepsSoFar": [
                "El médico necesitaba revisar un sarpullido debajo de la camisa de Alex.",
                "Alex preguntó por qué, y pidió que Mamá se quedara en la sala.",
                "El médico explicó todo y terminó rápido."
              ],
              "text": "Más tarde, Alex siente un pinchazo agudo de una vacuna de rutina que la enfermera no explicó del todo primero. ¿Qué debería hacer Alex?",
              "choices": [
                {
                  "text": "Quedarse en silencio ya que es el consultorio del médico, así que todo se permite.",
                  "correct": false,
                  "outcome": [
                    "Alex no dice nada sobre el pinchazo, pensando que en el consultorio todo se permite.",
                    "Alex se va sin saber para qué era la vacuna, y nadie le explica por qué le duele el brazo.",
                    "La próxima vez que algo duele en un chequeo, Alex otra vez no dice nada, y el médico nunca se entera."
                  ],
                  "feedback": "Incluso en un chequeo, siempre está bien decir si algo duele o se siente mal — eso es cierto sin importar dónde estés."
                },
                {
                  "text": "Decir “ay, eso dolió” y preguntar para qué era, ya que siempre está bien hablar, incluso durante un chequeo.",
                  "correct": true,
                  "feedback": "¡Sí! Siempre está bien hablar, incluso durante un chequeo."
                }
              ]
            }
          ],
          "recap": [
            "El contacto médico usualmente está bien cuando se explica, tiene una razón de salud real, y un adulto de confianza está presente o se le avisó.",
            "Siempre es justo preguntar “por qué” antes de que un médico o dentista revise algo.",
            "Puedes pedir que tu adulto de confianza se quede en la sala.",
            "Incluso durante un chequeo, siempre está bien decir si algo duele o se siente mal.",
            "El contacto médico y un contacto de señal de advertencia se sienten diferentes por razones reales, no por casualidad."
          ],
          "flashcards": [
            {
              "front": "El médico dice que necesita ver un sarpullido debajo de tu camisa.",
              "back": "“¿Por qué necesita revisar ahí?”",
              "act": "Escucha la razón. Pide que tu mamá o papá se quede en el cuarto.",
              "say": true,
              "alts": [
                "El médico dice que necesita revisarte {part}.",
                {
                  "front": "Una enfermera empieza a subirte la manga sin decirte por qué.",
                  "act": "Pregunta por qué y espera a que te explique."
                }
              ],
              "slots": {
                "part": [
                  "la espalda",
                  "el pecho",
                  "el estómago",
                  "los pies"
                ]
              }
            },
            {
              "front": "En un examen físico para deportes, el médico dice que necesita revisarte la columna.",
              "back": "“¿Por qué necesita revisar ahí?”",
              "act": "Pregunta por qué. Asegúrate de que tu mamá, tu papá o una enfermera esté en el cuarto.",
              "say": true
            },
            {
              "front": "El médico necesita revisarte debajo de la camisa.",
              "back": "“¿Mi mamá o mi papá se puede quedar en el cuarto?”",
              "act": "Espera a que entre tu mamá o papá antes de que empiece el examen.",
              "say": true,
              "alts": [
                "La enfermera dice: “Ahora vamos a {what}.”",
                {
                  "front": "Te da incomodidad estar a solas con un médico nuevo.",
                  "act": "Pide que tu mamá, tu papá o una enfermera también esté ahí."
                }
              ],
              "slots": {
                "what": [
                  "revisarte la piel",
                  "escuchar tu corazón y tus pulmones",
                  "revisarte la espalda"
                ]
              }
            },
            {
              "front": "El médico le pide a tu mamá que salga durante una parte de la consulta.",
              "back": "“¿Mi mamá o mi papá se puede quedar en el cuarto?”",
              "act": "Está bien preguntar. Si tu mamá sale, puedes pedir que se quede una enfermera.",
              "say": true
            },
            {
              "front": "La enfermera te pone una vacuna sin avisarte antes. Sientes un pinchazo.",
              "back": "“Ay, eso dolió. ¿Para qué era?”",
              "act": "Espera la respuesta. Siempre está bien decir algo.",
              "say": true,
              "alts": [
                "Durante {what}, sientes un pinchazo fuerte sin que nadie te avisara."
              ],
              "slots": {
                "what": [
                  "un análisis de sangre",
                  "una vacuna",
                  "una limpieza dental",
                  "una prueba de alergias"
                ]
              }
            },
            {
              "front": "El dentista te pincha la encía y te duele, pero no te dice por qué.",
              "back": "“Ay, eso dolió. ¿Para qué era?”",
              "act": "Levanta la mano y luego dilo.",
              "say": true
            },
            {
              "front": "Un amigo te ofrece una de sus pastillas recetadas para concentrarte.",
              "back": "“No. Yo no tomo medicina que no es mía.”",
              "act": "Di que no. Habla con tu mamá, tu papá o tu médico si necesitas ayuda.",
              "say": true,
              "alts": [
                "Alguien en {place} te ofrece una pastilla para {why}."
              ],
              "slots": {
                "place": [
                  "la escuela",
                  "una fiesta",
                  "el entrenamiento"
                ],
                "why": [
                  "relajarte",
                  "dormir",
                  "el dolor"
                ]
              }
            },
            {
              "front": "Tu amiga te dice: “Es solo mi medicina para dormir. No pasa nada.”",
              "back": "“No. Yo no tomo medicina que no es mía.”",
              "act": "Di que no y avísale a un adulto de confianza.",
              "say": true
            },
            {
              "front": "Empezaste a tomar una medicina nueva y ahora te mareas.",
              "back": "“Creo que esta medicina me está cayendo mal.”",
              "act": "Avísale hoy a tu mamá, tu papá o tu médico.",
              "say": true,
              "alts": [
                "Después de tomar tu medicina nueva, {what}."
              ],
              "slots": {
                "what": [
                  "te sale un sarpullido que da comezón",
                  "te duele el estómago",
                  "tienes mucho sueño en la escuela"
                ]
              }
            },
            {
              "front": "En una consulta de seguimiento, el médico te pregunta cómo te va con la medicina nueva.",
              "back": "“Creo que esta medicina me está cayendo mal.”",
              "act": "Dile al médico lo que notaste y cuándo empezó.",
              "say": true
            }
          ]
        }
      ]
    },
    "flashcards": [
      {
        "front": "¿Qué puede ayudar a que un chequeo dé menos miedo?",
        "back": "Preguntar qué va a pasar de antemano y traer algo que dé consuelo."
      },
      {
        "front": "Un sonido o luz en el dentista es demasiado. ¿Qué deberías hacer?",
        "back": "Decírselo al dentista — puede ajustar o explicar lo que está pasando."
      },
      {
        "front": "¿Puedes pedir una pausa durante un chequeo o visita al dentista?",
        "back": "Sí, casi siempre — por ejemplo levantando la mano."
      },
      {
        "front": "¿Qué tres cosas hacen que el contacto médico sea diferente de un contacto de señal de advertencia?",
        "back": "Se explica de antemano, tiene una razón de salud real, y un adulto de confianza está presente o se le avisó."
      },
      {
        "front": "¿Está bien preguntar “por qué” antes de que un médico revise algo?",
        "back": "Sí — siempre es justo preguntar por qué."
      },
      {
        "front": "Sientes un pinchazo durante una vacuna y duele. ¿Qué deberías hacer?",
        "back": "Decir que dolió y preguntar para qué era — siempre está bien hablar."
      }
    ],
    "video": {
      "youtubeId": "-Z2sggwJRZQ",
      "title": "Ir al médico o al dentista",
      "checkpoints": [
        {
          "time": 20,
          "question": "El personaje se siente nervioso por un chequeo. ¿Qué puede ayudar?",
          "choices": [
            {
              "text": "Preguntar qué va a pasar de antemano.",
              "correct": true
            },
            {
              "text": "Negarse por completo a entrar.",
              "correct": false
            }
          ]
        },
        {
          "time": 50,
          "question": "Un médico necesita revisar algo privado por una razón de salud. ¿Qué debería hacer el personaje?",
          "choices": [
            {
              "text": "Preguntar por qué, y pedir que un adulto de confianza se quede en la sala.",
              "correct": true
            },
            {
              "text": "Simplemente negarse pase lo que pase.",
              "correct": false
            }
          ]
        }
      ]
    }
  }
};
})();
