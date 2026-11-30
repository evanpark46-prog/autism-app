/* GENERATED FILE -- do not hand-edit. Edit js/data.js, then run:
     node tools/build-content.js */
(function(){
  TOPIC_CONTENT['lost-safety'] = {
  "en": {
    "title": "If I Get Separated",
    "tagline": "What to do if you can’t find the adult you came with.",
    "practicePrompt": "This week, pick a meeting spot with your grown-up for the next time you go somewhere new, in case you get separated.",
    "story": {
      "levels": [
        {
          "steps": [
            {
              "type": "narrative",
              "illustration": "store-lost",
              "kicker": "Step 1",
              "text": "Alex is at the grocery store with Mom. Alex stops to look at cereal, then looks up — Mom isn’t nearby anymore.",
              "cta": "story_next"
            },
            {
              "type": "decision",
              "illustration": "store-lost",
              "kicker": "What should Alex do?",
              "text": "What is the safest thing for Alex to do right now?",
              "choices": [
                {
                  "text": "Go outside to check the parking lot.",
                  "correct": false,
                  "outcome": [
                    "Alex walks outside to the parking lot.",
                    "There are lots of cars and no workers.",
                    "Mom is inside looking. Now she can’t find Alex."
                  ],
                  "feedback": "Leaving the building alone makes it much harder for your grown-up (and staff) to find you."
                },
                {
                  "text": "Hide in a clothing rack until someone finds you.",
                  "correct": false,
                  "outcome": [
                    "Alex hides inside a clothing rack.",
                    "Mom walks right by and does not see Alex.",
                    "Alex stays hidden and alone. Mom keeps looking."
                  ],
                  "feedback": "Hiding makes it harder for people to spot you. It’s better to be seen by someone who can help."
                },
                {
                  "text": "Stay inside and find a worker wearing a uniform or name tag to ask for help.",
                  "correct": true,
                  "feedback": "Yes — staying inside and finding a staff member is the fastest way to get help."
                }
              ]
            },
            {
              "type": "dialogue",
              "illustration": "store-lost",
              "lines": [
                {
                  "speaker": "Alex (thinking)",
                  "text": "I don’t see Mom anywhere… I should find someone who works here."
                },
                {
                  "speaker": "Cashier",
                  "text": "Hi there, are you looking for someone?"
                }
              ],
              "choices": [
                {
                  "text": "Just keep looking around the same aisle.",
                  "correct": false,
                  "outcome": [
                    "Alex walks past the cashier and looks in the same aisle.",
                    "Mom is not there. The aisle stays empty.",
                    "Mom is in another part of the store, and no one knows Alex is lost."
                  ],
                  "feedback": "Looking around alone doesn’t help as much as asking a worker directly."
                },
                {
                  "text": "Say “Yes, I can’t find my parent. Can you help me?”",
                  "correct": true,
                  "feedback": "Yes! Asking directly for help is exactly the right thing to do."
                }
              ],
              "replySpeaker": "Cashier"
            },
            {
              "type": "narrative",
              "illustration": "store-helper",
              "kicker": "Step 2",
              "text": "Alex finds a cashier wearing a store apron and says, “I can’t find my parent. Can you help me?”",
              "cta": "story_next"
            },
            {
              "type": "decision",
              "illustration": "store-helper",
              "kicker": "One more check",
              "text": "The cashier calls Alex’s parent over the store speaker. What should Alex do while waiting?",
              "choices": [
                {
                  "text": "Keep walking around to look on your own.",
                  "correct": false,
                  "outcome": [
                    "Alex walks away from the cashier to look.",
                    "Mom hears the speaker and goes to the cashier.",
                    "Alex is gone again. Now Mom can’t find Alex."
                  ],
                  "feedback": "Moving around again makes it harder for your grown-up to find you once they hear the announcement."
                },
                {
                  "text": "Stay right next to the cashier or help desk until the grown-up arrives.",
                  "correct": true,
                  "feedback": "Exactly — staying with the helper is what makes it easy for your grown-up to find you."
                }
              ]
            },
            {
              "type": "dialogue",
              "illustration": "store-helper",
              "lines": [
                {
                  "speaker": "Cashier",
                  "text": "I’m calling your parent over the speaker now. Just stay right here with me."
                },
                {
                  "speaker": "Alex",
                  "text": "Okay! What if I get lost again another time?"
                }
              ],
              "choices": [
                {
                  "text": "Try to find my own way out next time instead.",
                  "correct": false,
                  "outcome": [
                    "Next time, Alex tries to find the way alone.",
                    "Alex walks up and down and gets more mixed up.",
                    "Alex ends up even farther from Mom, and nobody knows Alex is lost."
                  ],
                  "feedback": "Finding a worker is still the fastest, safest way — don’t try to handle it alone."
                },
                {
                  "text": "Find a worker with a uniform or name tag and ask for help, every time.",
                  "correct": true,
                  "feedback": "Exactly — that’s the reliable rule, every single time."
                }
              ],
              "replySpeaker": "Cashier"
            },
            {
              "type": "matching",
              "illustration": "store-helper",
              "kicker": "Match them up!",
              "text": "Tap an idea on the left, then tap what it means on the right.",
              "pairs": [
                {
                  "left": "A worker with a uniform or name tag",
                  "right": "It’s their job to help, and they can use the store speaker"
                },
                {
                  "left": "Staying inside the building",
                  "right": "Makes it easier for staff and your grown-up to find you"
                },
                {
                  "left": "Staying next to the helper",
                  "right": "Makes it easy for your grown-up to find you"
                }
              ]
            }
          ],
          "recap": [
            "Stay inside the building — don’t go outside alone to look.",
            "Find a worker wearing a uniform or name tag.",
            "Say clearly: “I can’t find my parent. Can you help me?”",
            "Stay with that helper until your grown-up arrives.",
            "Staff have the job and tools, like a store speaker, to help find your grown-up."
          ]
        },
        {
          "steps": [
            {
              "type": "narrative",
              "illustration": "store-lost",
              "kicker": "Step 1",
              "text": "Alex is at a busy amusement park with a group from school. During a break, Alex turns around and the group is gone.",
              "cta": "story_next"
            },
            {
              "type": "decision",
              "illustration": "store-lost",
              "kicker": "What should Alex do?",
              "text": "Alex is lost in a crowded place, not just a store. What’s the safest first step?",
              "choices": [
                {
                  "text": "Look for the nearest ride and get in line to stay busy while waiting.",
                  "correct": false,
                  "outcome": [
                    "Alex gets in a long line for the nearest ride.",
                    "The line winds around, and Alex ends up far from the break spot.",
                    "The group comes back looking, but nobody can spot Alex in the long line."
                  ],
                  "feedback": "Getting in a line moves you further from where the group might look for you — it’s safer to get help finding them."
                },
                {
                  "text": "Go to a staff member, a help point, or a security person and explain what happened.",
                  "correct": true,
                  "feedback": "Yes — staff, help points, and security are there exactly for this, even somewhere bigger and busier than a store."
                },
                {
                  "text": "Try calling out the group’s names loudly while walking around to search.",
                  "correct": false,
                  "outcome": [
                    "Alex walks around the park shouting the group’s names.",
                    "The park is so loud that nobody hears, and Alex ends up somewhere new.",
                    "Now Alex is even farther from the group and doesn’t know where they are."
                  ],
                  "feedback": "Walking around while searching can take you further from where you were separated — it’s safer to get a staff member to help look."
                }
              ]
            },
            {
              "type": "dialogue",
              "illustration": "store-lost",
              "lines": [
                {
                  "speaker": "Alex (thinking)",
                  "text": "This is bigger than a store… I need to find someone who works here."
                },
                {
                  "speaker": "Park Staff",
                  "text": "Hi! Are you here by yourself?"
                }
              ],
              "choices": [
                {
                  "text": "Say “No, I’m fine,” and keep walking alone.",
                  "correct": false,
                  "outcome": [
                    "Alex says, “No, I’m fine,” and walks away from the park staff.",
                    "Alex wanders past rides and food stands, but the group is nowhere.",
                    "Now Alex is alone again, and the person who could have helped is gone."
                  ],
                  "feedback": "It’s safer to explain what happened, even if you feel like you can handle it alone."
                },
                {
                  "text": "Explain that Alex got separated from the group.",
                  "correct": true,
                  "feedback": "Yes — explaining clearly helps staff help you faster."
                }
              ]
            },
            {
              "type": "narrative",
              "illustration": "store-helper",
              "kicker": "Step 2",
              "text": "The staff member takes Alex to a help point, calls Alex’s chaperone over the radio, and stays with Alex.",
              "cta": "story_next"
            },
            {
              "type": "decision",
              "illustration": "store-helper",
              "kicker": "One more check",
              "text": "The chaperone is on the way but it will take a few minutes. What should Alex do while waiting?",
              "choices": [
                {
                  "text": "Wait right there with the staff member until the chaperone arrives.",
                  "correct": true,
                  "feedback": "Exactly — staying in one known spot with a helper makes it easy for your chaperone to find you."
                },
                {
                  "text": "Walk toward where the group was last seen to save time.",
                  "correct": false,
                  "outcome": [
                    "Alex leaves the help point and walks toward where the group was.",
                    "The chaperone arrives at the help point, but Alex isn’t there.",
                    "Now the chaperone and the staff have to start searching all over again."
                  ],
                  "feedback": "Moving to a new spot means the chaperone won’t know where to find you — staying put with the helper is safest."
                }
              ]
            },
            {
              "type": "dialogue",
              "illustration": "store-helper",
              "lines": [
                {
                  "speaker": "Park Staff",
                  "text": "Your chaperone is on the way. You’re doing great staying calm."
                },
                {
                  "speaker": "Alex",
                  "text": "Thanks! Does this rule work at any big place, not just here?"
                }
              ],
              "choices": [
                {
                  "text": "No, it’s only for amusement parks.",
                  "correct": false,
                  "outcome": [
                    "Alex believes the rule is only for amusement parks.",
                    "Later, Alex gets separated at a busy mall and doesn’t look for staff.",
                    "Alex wanders around alone, and it takes much longer to find Alex’s family."
                  ],
                  "feedback": "This rule actually works anywhere big or busy — stores, parks, events, anywhere."
                },
                {
                  "text": "Yes, finding staff and staying put works anywhere big or busy.",
                  "correct": true,
                  "feedback": "Exactly right — this rule applies everywhere, not just here."
                }
              ],
              "replySpeaker": "Park Staff"
            },
            {
              "type": "matching",
              "illustration": "store-helper",
              "kicker": "Match them up!",
              "text": "Tap an idea on the left, then tap what it means on the right.",
              "pairs": [
                {
                  "left": "Moving to a new spot to search",
                  "right": "Means your chaperone won’t know where you went"
                },
                {
                  "left": "Staff, a help point, or security",
                  "right": "There to help even in a big, busy place"
                },
                {
                  "left": "The “find staff and stay put” rule",
                  "right": "Works anywhere big or busy, not just stores"
                }
              ]
            }
          ],
          "recap": [
            "The “find a staff member and stay put” rule works in any busy place, not just stores.",
            "Help points, security, and staff wearing uniforms or badges are there to help with exactly this.",
            "Searching around on your own can take you further from where you were separated.",
            "Once a helper is contacting your adult, stay in that one spot until they arrive.",
            "This rule works everywhere big or busy, not just at one specific kind of place."
          ]
        },
        {
          "steps": [
            {
              "type": "narrative",
              "illustration": "store-lost",
              "kicker": "Step 1",
              "text": "Alex is at a concert with an older cousin. Phones have no signal because the venue is so crowded, and Alex loses sight of the cousin in the crowd.",
              "cta": "story_next"
            },
            {
              "type": "decision",
              "illustration": "store-lost",
              "kicker": "What should Alex do?",
              "text": "There’s no phone signal and it’s very loud and crowded. What’s the safest choice?",
              "choices": [
                {
                  "text": "Push through the crowd trying to spot the cousin.",
                  "correct": false,
                  "outcome": [
                    "Alex starts squeezing and pushing through the packed crowd to find the cousin.",
                    "People push back, and the crowd carries Alex farther from where they were.",
                    "Alex is boxed in by strangers and noise, and no one notices Alex needs help."
                  ],
                  "feedback": "Pushing through a dense, loud crowd can be unsafe and makes it harder for anyone to notice you need help."
                },
                {
                  "text": "Head to a clearly marked staff or security spot, like near an exit or info booth, and ask for help.",
                  "correct": true,
                  "feedback": "Right — heading to a visible, staffed spot works even when it’s loud and phones aren’t working, because it’s a fixed place your cousin or venue staff can check."
                },
                {
                  "text": "Wait exactly where you are no matter what, even if it’s in the middle of a packed crowd.",
                  "correct": false,
                  "outcome": [
                    "Alex plants both feet and stays put in the middle of the packed crowd.",
                    "The crowd keeps shifting and bumping, and Alex gets swept along anyway.",
                    "Alex ends up in some random part of the crowd, not a spot anyone would think to look."
                  ],
                  "feedback": "Staying in the middle of a moving crowd isn’t the same as staying somewhere findable — it’s safer to move toward a clear, staffed spot like an exit or info booth."
                }
              ]
            },
            {
              "type": "dialogue",
              "illustration": "store-lost",
              "lines": [
                {
                  "speaker": "Alex (thinking)",
                  "text": "No signal, so loud… I need a fixed spot, not the middle of the crowd."
                },
                {
                  "speaker": "Security",
                  "text": "Are you lost? Let’s get you to the info booth."
                }
              ],
              "choices": [
                {
                  "text": "Say it’s fine and keep looking on your own.",
                  "correct": false,
                  "outcome": [
                    "Alex tells security, “It’s fine,” and slips back into the crowd.",
                    "With no signal and loud music, Alex can’t spot the cousin anywhere.",
                    "Alex is alone in the crowd again, and the person who could have helped is gone."
                  ],
                  "feedback": "Going with security to a fixed, visible spot is much safer than continuing to search alone in a loud crowd."
                },
                {
                  "text": "Go with security to the info booth.",
                  "correct": true,
                  "feedback": "Yes — heading to a fixed, staffed spot is exactly right."
                }
              ]
            },
            {
              "type": "narrative",
              "illustration": "store-helper",
              "kicker": "Step 2",
              "text": "Alex reaches an info booth near an exit. Staff there have a system for reuniting separated groups and page the cousin over the venue speakers.",
              "cta": "story_next"
            },
            {
              "type": "decision",
              "illustration": "store-helper",
              "kicker": "One more check",
              "text": "Before the event, Alex and the cousin had agreed on a specific meeting spot if they got separated. Why does agreeing on that ahead of time help?",
              "choices": [
                {
                  "text": "Because it gives you both one clear place to go to, even if phones don’t work.",
                  "correct": true,
                  "feedback": "Exactly — a plan made ahead of time means you don’t have to guess or rely on your phone working in the moment."
                },
                {
                  "text": "Because it means you never actually need to ask staff for help.",
                  "correct": false,
                  "outcome": [
                    "Alex believes a planned meeting spot means staff are never needed.",
                    "At the next event, Alex waits at the meeting spot alone and doesn’t tell anyone.",
                    "The cousin is stuck across the venue, and Alex waits a long time without anyone knowing."
                  ],
                  "feedback": "A meeting spot is a great backup plan, but it’s still smart to get staff involved too, especially in a big or unfamiliar place."
                }
              ]
            },
            {
              "type": "dialogue",
              "illustration": "store-helper",
              "lines": [
                {
                  "speaker": "Alex",
                  "text": "My cousin and I actually planned a meeting spot before tonight, just in case."
                },
                {
                  "speaker": "Security",
                  "text": "That’s smart! Where is it?"
                }
              ],
              "choices": [
                {
                  "text": "Say the meeting spot doesn’t matter now since staff are already helping.",
                  "correct": false,
                  "outcome": [
                    "Alex tells security the meeting spot doesn’t matter anymore.",
                    "The cousin hears the page but goes to the planned meeting spot instead.",
                    "The cousin waits there while Alex waits at the booth, and nobody thinks to check the other spot."
                  ],
                  "feedback": "Mentioning the planned meeting spot still helps — staff can check there too, or use it as a backup plan."
                },
                {
                  "text": "Tell security the planned meeting spot so they can help check there too.",
                  "correct": true,
                  "feedback": "Yes — sharing that plan gives staff another way to help reunite you."
                }
              ],
              "replySpeaker": "Security"
            },
            {
              "type": "sequence",
              "illustration": "store-helper",
              "kicker": "What comes next?",
              "stepsSoFar": [
                "Alex lost sight of the cousin in a crowded, loud concert with no phone signal.",
                "Alex headed to a staffed info booth near an exit instead of pushing through the crowd.",
                "Staff paged the cousin over the venue speakers."
              ],
              "text": "Alex mentions having a pre-planned meeting spot with the cousin. A friend later says that means Alex didn’t need to bother finding staff at all. What should Alex remember?",
              "choices": [
                {
                  "text": "Having a planned meeting spot means you never need to involve staff.",
                  "correct": false,
                  "outcome": [
                    "Alex starts believing that having a meeting spot means never involving staff.",
                    "Next time, the meeting spot is roped off, and Alex doesn’t ask anyone for help.",
                    "Alex ends up stuck and unsure where to go, with no backup plan and no one helping."
                  ],
                  "feedback": "A plan is a great backup, but staff have tools, like paging, that can help even faster."
                },
                {
                  "text": "A plan is a great backup, but staff have tools, like paging, that can help even faster.",
                  "correct": true,
                  "feedback": "Exactly right — a plan and staff help work best together."
                }
              ]
            }
          ],
          "recap": [
            "In loud, crowded, or signal-dead places, head for a clearly staffed spot like an exit or info booth.",
            "Pushing through a dense crowd to search is riskier than going somewhere fixed and visible.",
            "Agreeing on a meeting spot before a big event is a smart backup plan.",
            "Even with a meeting-spot plan, it’s still smart to get staff or security involved.",
            "A plan and staff help work best together, not instead of each other."
          ]
        }
      ]
    },
    "flashcards": [
      {
        "front": "If you get separated from your grown-up in a store, what’s the first rule?",
        "back": "Stay inside the store — don’t go outside alone."
      },
      {
        "front": "Who is a safe person to ask for help in a store?",
        "back": "A worker wearing a uniform or name tag."
      },
      {
        "front": "What can you say to ask for help?",
        "back": "“I can’t find my parent. Can you help me?”"
      },
      {
        "front": "True or false: it’s better to hide and wait quietly.",
        "back": "False — find a helper so you can be found faster."
      },
      {
        "front": "Where should you stay once you find a helper?",
        "back": "Right next to them until your grown-up arrives."
      },
      {
        "front": "Who should you ask for help first — a shopper or a staff member?",
        "back": "A staff member wearing a uniform or name tag is the safer first choice."
      }
    ],
    "video": {
      "youtubeId": "_G_t3jMTADg",
      "title": "What to do if you get separated",
      "checkpoints": [
        {
          "time": 25,
          "question": "The character can’t find their parent in the store. What should they do first?",
          "choices": [
            {
              "text": "Stay inside and find a staff member.",
              "correct": true
            },
            {
              "text": "Go check outside in the parking lot.",
              "correct": false
            }
          ]
        },
        {
          "time": 60,
          "question": "A staff member is making an announcement. Where should the character wait?",
          "choices": [
            {
              "text": "Right next to the staff member.",
              "correct": true
            },
            {
              "text": "Walking around a different aisle.",
              "correct": false
            }
          ]
        }
      ]
    }
  },
  "es": {
    "title": "Si me separo de mi adulto",
    "tagline": "Qué hacer si no encuentras al adulto con quien llegaste.",
    "practicePrompt": "Esta semana, elige un punto de encuentro con tu adulto para la próxima vez que vayan a un lugar nuevo, en caso de que te separes.",
    "story": {
      "levels": [
        {
          "steps": [
            {
              "type": "narrative",
              "illustration": "store-lost",
              "kicker": "Paso 1",
              "text": "Alex está en el supermercado con su mamá. Alex se detiene a mirar los cereales, y cuando levanta la vista, su mamá ya no está cerca.",
              "cta": "story_next"
            },
            {
              "type": "decision",
              "illustration": "store-lost",
              "kicker": "¿Qué debería hacer Alex?",
              "text": "¿Qué es lo más seguro que Alex puede hacer en este momento?",
              "choices": [
                {
                  "text": "Salir a revisar el estacionamiento.",
                  "correct": false,
                  "outcome": [
                    "Alex sale al estacionamiento.",
                    "Hay muchos carros y nadie que trabaje ahí.",
                    "Su mamá está adentro buscando. Ahora no encuentra a Alex."
                  ],
                  "feedback": "Salir del edificio sin tu adulto hace que sea mucho más difícil que tu adulto (y el personal) te encuentren."
                },
                {
                  "text": "Esconderse entre la ropa hasta que alguien encuentre a Alex.",
                  "correct": false,
                  "outcome": [
                    "Alex se esconde entre la ropa.",
                    "Su mamá pasa cerca y no ve a Alex.",
                    "Alex sigue entre la ropa, sin nadie cerca. Su mamá sigue buscando."
                  ],
                  "feedback": "Esconderse hace más difícil que te vean. Es mejor que alguien que pueda ayudarte te vea."
                },
                {
                  "text": "Quedarse dentro y buscar a un trabajador con uniforme o gafete para pedir ayuda.",
                  "correct": true,
                  "feedback": "Sí — quedarte dentro y buscar a alguien del personal es la forma más rápida de conseguir ayuda."
                }
              ]
            },
            {
              "type": "dialogue",
              "illustration": "store-lost",
              "lines": [
                {
                  "speaker": "Alex (pensando)",
                  "text": "No veo a mamá por ningún lado… debería buscar a alguien que trabaje aquí."
                },
                {
                  "speaker": "Cajera",
                  "text": "Hola, ¿estás buscando a alguien?"
                }
              ],
              "choices": [
                {
                  "text": "Solo seguir mirando por el mismo pasillo.",
                  "correct": false,
                  "outcome": [
                    "Alex pasa junto a la cajera y sigue mirando el mismo pasillo.",
                    "Su mamá no está ahí. El pasillo sigue vacío.",
                    "Su mamá está en otra parte de la tienda, y nadie sabe que Alex se perdió."
                  ],
                  "feedback": "Buscar por tu cuenta no ayuda tanto como pedirle ayuda directamente a alguien del personal."
                },
                {
                  "text": "Decir “Sí, no encuentro a mi papá o mamá. ¿Me puede ayudar?”",
                  "correct": true,
                  "feedback": "¡Sí! Pedir ayuda directamente es exactamente lo correcto."
                }
              ],
              "replySpeaker": "Cajera"
            },
            {
              "type": "narrative",
              "illustration": "store-helper",
              "kicker": "Paso 2",
              "text": "Alex encuentra a una cajera con delantal de la tienda y le dice: “No encuentro a mi papá o mamá. ¿Me puede ayudar?”",
              "cta": "story_next"
            },
            {
              "type": "decision",
              "illustration": "store-helper",
              "kicker": "Una pregunta más",
              "text": "La cajera llama al papá o mamá de Alex por el altavoz de la tienda. ¿Qué debería hacer Alex mientras espera?",
              "choices": [
                {
                  "text": "Seguir caminando para buscar por su cuenta.",
                  "correct": false,
                  "outcome": [
                    "Alex se aleja de la cajera para buscar.",
                    "Su mamá oye el altavoz y va con la cajera.",
                    "Alex ya no está. Ahora su mamá no encuentra a Alex."
                  ],
                  "feedback": "Moverse de nuevo hace más difícil que tu adulto te encuentre después de escuchar el anuncio."
                },
                {
                  "text": "Quedarse justo al lado de la cajera o el mostrador de ayuda hasta que llegue el adulto.",
                  "correct": true,
                  "feedback": "Exactamente — quedarte con quien te está ayudando es lo que hace fácil que tu adulto te encuentre."
                }
              ]
            },
            {
              "type": "dialogue",
              "illustration": "store-helper",
              "lines": [
                {
                  "speaker": "Cajera",
                  "text": "Ya estoy llamando a tu papá o mamá por el altavoz. Solo quédate aquí conmigo."
                },
                {
                  "speaker": "Alex",
                  "text": "Está bien. ¿Qué hago si me pierdo otra vez?"
                }
              ],
              "choices": [
                {
                  "text": "Intentar encontrar mi propio camino la próxima vez.",
                  "correct": false,
                  "outcome": [
                    "La próxima vez, Alex intenta encontrar el camino sin ayuda.",
                    "Alex camina de aquí para allá y se confunde más.",
                    "Alex termina todavía más lejos de su mamá, y nadie sabe que se perdió."
                  ],
                  "feedback": "Buscar a alguien del personal sigue siendo la forma más rápida y segura — no intentes resolverlo sin ayuda."
                },
                {
                  "text": "Buscar a un trabajador con uniforme o gafete y pedir ayuda, siempre.",
                  "correct": true,
                  "feedback": "Exactamente — esa es la regla confiable, siempre."
                }
              ],
              "replySpeaker": "Cajera"
            },
            {
              "type": "matching",
              "illustration": "store-helper",
              "kicker": "¡Empareja!",
              "text": "Toca una idea a la izquierda, luego toca lo que significa a la derecha.",
              "pairs": [
                {
                  "left": "Un trabajador con uniforme o gafete",
                  "right": "Su trabajo es ayudar, y pueden usar el altavoz de la tienda"
                },
                {
                  "left": "Quedarse dentro del edificio",
                  "right": "Hace más fácil que el personal y tu adulto te encuentren"
                },
                {
                  "left": "Quedarse junto a quien te ayuda",
                  "right": "Hace fácil que tu adulto te encuentre"
                }
              ]
            }
          ],
          "recap": [
            "Quédate dentro del edificio — no salgas a buscar sin tu adulto.",
            "Busca a un trabajador con uniforme o gafete.",
            "Di claramente: “No encuentro a mi papá o mamá. ¿Me puede ayudar?”",
            "Quédate con esa persona hasta que llegue tu adulto.",
            "El personal tiene el trabajo y las herramientas, como el altavoz de la tienda, para ayudar a encontrar a tu adulto."
          ]
        },
        {
          "steps": [
            {
              "type": "narrative",
              "illustration": "store-lost",
              "kicker": "Paso 1",
              "text": "Alex está en un parque de diversiones muy concurrido con un grupo de la escuela. Durante un descanso, Alex se da vuelta y el grupo ya no está.",
              "cta": "story_next"
            },
            {
              "type": "decision",
              "illustration": "store-lost",
              "kicker": "¿Qué debería hacer Alex?",
              "text": "Alex se perdió en un lugar concurrido, no solo en una tienda. ¿Cuál es el primer paso más seguro?",
              "choices": [
                {
                  "text": "Buscar la atracción más cercana y hacer fila para pasar el tiempo mientras espera.",
                  "correct": false,
                  "outcome": [
                    "Alex hace fila en la atracción más cercana.",
                    "La fila da muchas vueltas, y Alex termina lejos del lugar del descanso.",
                    "El grupo regresa a buscar, pero nadie encuentra a Alex en la fila tan larga."
                  ],
                  "feedback": "Hacer fila te aleja más de donde el grupo podría buscarte — es más seguro conseguir ayuda para encontrarlos."
                },
                {
                  "text": "Ir con alguien del personal, a un punto de ayuda o con seguridad, y explicar lo que pasó.",
                  "correct": true,
                  "feedback": "Sí — el personal, los puntos de ayuda y seguridad están exactamente para esto, incluso en un lugar más grande y concurrido que una tienda."
                },
                {
                  "text": "Intentar gritar los nombres del grupo mientras camina buscando.",
                  "correct": false,
                  "outcome": [
                    "Alex camina por el parque gritando los nombres del grupo.",
                    "Hay tanto ruido que nadie escucha a Alex, y Alex termina en un lugar nuevo.",
                    "Ahora Alex está aún más lejos del grupo y no sabe dónde están."
                  ],
                  "feedback": "Caminar mientras buscas puede alejarte más de donde te separaste — es más seguro que un miembro del personal ayude a buscar."
                }
              ]
            },
            {
              "type": "dialogue",
              "illustration": "store-lost",
              "lines": [
                {
                  "speaker": "Alex (pensando)",
                  "text": "Esto es más grande que una tienda… necesito encontrar a alguien que trabaje aquí."
                },
                {
                  "speaker": "Personal del parque",
                  "text": "¡Hola! ¿No hay nadie contigo?"
                }
              ],
              "choices": [
                {
                  "text": "Decir “No, estoy bien”, y seguir caminando sin ayuda.",
                  "correct": false,
                  "outcome": [
                    "Alex dice: “No, estoy bien”, y se aleja del personal del parque.",
                    "Alex pasa por atracciones y puestos de comida, pero el grupo no aparece.",
                    "Ahora Alex vuelve a estar sin nadie, y la persona que pudo ayudar ya no está."
                  ],
                  "feedback": "Es más seguro explicar lo que pasó, aunque sientas que puedes resolverlo por tu cuenta."
                },
                {
                  "text": "Explicar que Alex se separó del grupo.",
                  "correct": true,
                  "feedback": "Sí — explicar claramente ayuda al personal a ayudarte más rápido."
                }
              ]
            },
            {
              "type": "narrative",
              "illustration": "store-helper",
              "kicker": "Paso 2",
              "text": "El miembro del personal lleva a Alex a un punto de ayuda, llama al acompañante de Alex por radio y se queda con Alex.",
              "cta": "story_next"
            },
            {
              "type": "decision",
              "illustration": "store-helper",
              "kicker": "Una pregunta más",
              "text": "El acompañante está en camino pero tardará unos minutos. ¿Qué debería hacer Alex mientras espera?",
              "choices": [
                {
                  "text": "Esperar justo ahí con el miembro del personal hasta que llegue el acompañante.",
                  "correct": true,
                  "feedback": "Exactamente — quedarte en un lugar conocido con alguien que ayuda hace que sea fácil que tu acompañante te encuentre."
                },
                {
                  "text": "Caminar hacia donde se vio al grupo por última vez para ahorrar tiempo.",
                  "correct": false,
                  "outcome": [
                    "Alex deja el punto de ayuda y camina hacia donde estaba el grupo.",
                    "El acompañante llega al punto de ayuda, pero Alex no está ahí.",
                    "Ahora el acompañante y el personal tienen que empezar a buscar otra vez."
                  ],
                  "feedback": "Moverte a un lugar nuevo significa que el acompañante no sabrá dónde encontrarte — quedarte con la persona que ayuda es más seguro."
                }
              ]
            },
            {
              "type": "dialogue",
              "illustration": "store-helper",
              "lines": [
                {
                  "speaker": "Personal del parque",
                  "text": "Tu acompañante está en camino. Lo estás haciendo muy bien manteniendo la calma."
                },
                {
                  "speaker": "Alex",
                  "text": "¡Gracias! ¿Esta regla funciona en cualquier lugar grande, no solo aquí?"
                }
              ],
              "choices": [
                {
                  "text": "No, es solo para parques de diversiones.",
                  "correct": false,
                  "outcome": [
                    "Alex cree que la regla es solo para parques de diversiones.",
                    "Después, Alex se separa de su familia en un centro comercial lleno y no busca al personal.",
                    "Alex camina sin ayuda por todas partes, y encontrar a su familia tarda mucho más."
                  ],
                  "feedback": "Esta regla en realidad funciona en cualquier lugar grande o concurrido — tiendas, parques, eventos, donde sea."
                },
                {
                  "text": "Sí, buscar al personal y quedarse en un lugar funciona en cualquier lugar grande o concurrido.",
                  "correct": true,
                  "feedback": "¡Exacto! Esta regla sirve en todos lados, no solo aquí."
                }
              ],
              "replySpeaker": "Personal del parque"
            },
            {
              "type": "matching",
              "illustration": "store-helper",
              "kicker": "¡Empareja!",
              "text": "Toca una idea a la izquierda, luego toca lo que significa a la derecha.",
              "pairs": [
                {
                  "left": "Moverte a un lugar nuevo para buscar",
                  "right": "Significa que tu acompañante no sabrá a dónde fuiste"
                },
                {
                  "left": "Personal, un punto de ayuda o seguridad",
                  "right": "Están ahí para ayudar incluso en un lugar grande y concurrido"
                },
                {
                  "left": "La regla de “buscar al personal y quedarse en un lugar”",
                  "right": "Funciona en cualquier lugar grande o concurrido, no solo tiendas"
                }
              ]
            }
          ],
          "recap": [
            "La regla de “busca a alguien del personal y quédate ahí” funciona en cualquier lugar concurrido, no solo en tiendas.",
            "Los puntos de ayuda, seguridad y el personal con uniforme o gafete están ahí para ayudar exactamente con esto.",
            "Buscar por tu cuenta puede alejarte más de donde te separaste.",
            "Una vez que alguien está contactando a tu adulto, quédate en ese lugar hasta que llegue.",
            "Esta regla funciona en cualquier lugar grande o concurrido, no solo en un tipo específico de lugar."
          ]
        },
        {
          "steps": [
            {
              "type": "narrative",
              "illustration": "store-lost",
              "kicker": "Paso 1",
              "text": "Alex está en un concierto con un primo mayor. Los teléfonos no tienen señal porque el lugar está muy lleno, y Alex pierde de vista al primo entre la multitud.",
              "cta": "story_next"
            },
            {
              "type": "decision",
              "illustration": "store-lost",
              "kicker": "¿Qué debería hacer Alex?",
              "text": "No hay señal de teléfono y hay mucho ruido y gente. ¿Cuál es la opción más segura?",
              "choices": [
                {
                  "text": "Abrirse paso entre la multitud tratando de encontrar al primo.",
                  "correct": false,
                  "outcome": [
                    "Alex empieza a empujar y abrirse paso entre la multitud para encontrar al primo.",
                    "La gente también empuja, y la multitud lleva a Alex más lejos de donde estaba.",
                    "Alex queda en medio de desconocidos y ruido, y nadie nota que necesita ayuda."
                  ],
                  "feedback": "Abrirse paso entre una multitud densa y ruidosa puede ser inseguro y hace más difícil que alguien note que necesitas ayuda."
                },
                {
                  "text": "Ir a un punto de personal o seguridad claramente marcado, como cerca de una salida o un mostrador de información, y pedir ayuda.",
                  "correct": true,
                  "feedback": "Correcto — ir a un lugar visible y con personal funciona incluso cuando hay mucho ruido y los teléfonos no funcionan, porque es un lugar fijo que tu primo o el personal del lugar pueden revisar."
                },
                {
                  "text": "Esperar exactamente donde estás sin importar qué, aunque sea en medio de una multitud apretada.",
                  "correct": false,
                  "outcome": [
                    "Alex se queda firme en medio de la multitud apretada.",
                    "La multitud sigue moviéndose y empujando, y arrastra a Alex de todas formas.",
                    "Ahora Alex está en un lugar cualquiera de la multitud, no en un sitio donde alguien pensaría buscar."
                  ],
                  "feedback": "Quedarte en medio de una multitud en movimiento no es lo mismo que quedarte en un lugar donde te puedan encontrar — es más seguro moverte hacia un lugar claro y con personal, como una salida o un mostrador de información."
                }
              ]
            },
            {
              "type": "dialogue",
              "illustration": "store-lost",
              "lines": [
                {
                  "speaker": "Alex (pensando)",
                  "text": "No hay señal, hay tanto ruido… necesito un lugar fijo, no el medio de la multitud."
                },
                {
                  "speaker": "Seguridad",
                  "text": "¿Te perdiste? Vamos al mostrador de información."
                }
              ],
              "choices": [
                {
                  "text": "Decir que está bien y seguir buscando sin ayuda.",
                  "correct": false,
                  "outcome": [
                    "Alex le dice a seguridad: “Está bien”, y vuelve a meterse en la multitud.",
                    "Sin señal y con la música tan fuerte, Alex no ve al primo por ningún lado.",
                    "Alex vuelve a estar sin nadie en la multitud, y la persona que pudo ayudar ya no está."
                  ],
                  "feedback": "Ir con seguridad a un lugar fijo y visible es mucho más seguro que seguir buscando por tu cuenta en una multitud ruidosa."
                },
                {
                  "text": "Ir con seguridad al mostrador de información.",
                  "correct": true,
                  "feedback": "Sí — ir a un lugar fijo y con personal es exactamente lo correcto."
                }
              ]
            },
            {
              "type": "narrative",
              "illustration": "store-helper",
              "kicker": "Paso 2",
              "text": "Alex llega a un mostrador de información cerca de una salida. El personal ahí tiene un sistema para reunir a grupos separados y llama al primo por los altavoces del lugar.",
              "cta": "story_next"
            },
            {
              "type": "decision",
              "illustration": "store-helper",
              "kicker": "Una pregunta más",
              "text": "Antes del evento, Alex y su primo habían acordado un lugar específico para encontrarse si se separaban. ¿Por qué ayuda acordar eso de antemano?",
              "choices": [
                {
                  "text": "Porque les da a ambos un lugar claro adónde ir, incluso si los teléfonos no funcionan.",
                  "correct": true,
                  "feedback": "Exactamente — un plan hecho de antemano significa que no tienes que adivinar ni depender de que el teléfono funcione en el momento."
                },
                {
                  "text": "Porque significa que nunca necesitas pedir ayuda al personal.",
                  "correct": false,
                  "outcome": [
                    "Alex cree que un lugar de encuentro significa que nunca necesita al personal.",
                    "En el siguiente evento, Alex espera sin compañía en el lugar de encuentro y no le avisa a nadie.",
                    "El primo está atrapado al otro lado del lugar, y Alex espera mucho tiempo sin que nadie lo sepa."
                  ],
                  "feedback": "Un lugar de encuentro es un buen plan de respaldo, pero sigue siendo inteligente también involucrar al personal, especialmente en un lugar grande o desconocido."
                }
              ]
            },
            {
              "type": "dialogue",
              "illustration": "store-helper",
              "lines": [
                {
                  "speaker": "Alex",
                  "text": "Mi primo y yo en realidad planeamos un lugar de encuentro antes de esta noche, por si acaso."
                },
                {
                  "speaker": "Seguridad",
                  "text": "¡Qué inteligente! ¿Dónde es?"
                }
              ],
              "choices": [
                {
                  "text": "Decir que el lugar de encuentro ya no importa porque el personal ya está ayudando.",
                  "correct": false,
                  "outcome": [
                    "Alex le dice a seguridad que el lugar de encuentro ya no importa.",
                    "El primo escucha el anuncio, pero va al lugar de encuentro planeado.",
                    "El primo espera ahí mientras Alex espera en el mostrador, y nadie piensa en revisar el otro lugar."
                  ],
                  "feedback": "Mencionar el lugar de encuentro planeado igual ayuda — el personal puede revisar ahí también, o usarlo como plan de respaldo."
                },
                {
                  "text": "Decirle a seguridad el lugar de encuentro planeado para que también puedan revisar ahí.",
                  "correct": true,
                  "feedback": "Sí — compartir ese plan le da al personal otra forma de ayudar a reunirlos."
                }
              ],
              "replySpeaker": "Seguridad"
            },
            {
              "type": "sequence",
              "illustration": "store-helper",
              "kicker": "¿Qué sigue?",
              "stepsSoFar": [
                "Alex perdió de vista a su primo en un concierto ruidoso y concurrido sin señal de teléfono.",
                "Alex fue a un mostrador de información con personal cerca de una salida en vez de abrirse paso entre la multitud.",
                "El personal llamó al primo por los altavoces del lugar."
              ],
              "text": "Alex menciona que tenía un lugar de encuentro planeado de antemano con su primo. Un amigo después dice que eso significaba que Alex no necesitaba molestarse en buscar al personal. ¿Qué debería recordar Alex?",
              "choices": [
                {
                  "text": "Tener un lugar de encuentro planeado significa que nunca necesitas involucrar al personal.",
                  "correct": false,
                  "outcome": [
                    "Alex empieza a creer que tener un lugar de encuentro significa nunca involucrar al personal.",
                    "La próxima vez, el lugar de encuentro está cerrado, y Alex no le pide ayuda a nadie.",
                    "Alex se queda sin saber adónde ir, sin plan de respaldo y sin nadie que le ayude."
                  ],
                  "feedback": "Un plan es un gran respaldo, pero el personal tiene herramientas, como los altavoces, que pueden ayudar aún más rápido."
                },
                {
                  "text": "Un plan es un gran respaldo, pero el personal tiene herramientas, como los altavoces, que pueden ayudar aún más rápido.",
                  "correct": true,
                  "feedback": "¡Exacto! Un plan y la ayuda del personal funcionan mejor juntos."
                }
              ]
            }
          ],
          "recap": [
            "En lugares ruidosos, concurridos o sin señal, dirígete a un punto claramente atendido por personal, como una salida o un mostrador de información.",
            "Abrirse paso entre una multitud densa para buscar es más arriesgado que ir a un lugar fijo y visible.",
            "Acordar un lugar de encuentro antes de un evento grande es un buen plan de respaldo.",
            "Incluso con un plan de lugar de encuentro, sigue siendo inteligente involucrar al personal o seguridad.",
            "Un plan y la ayuda del personal funcionan mejor juntos, no uno en lugar del otro."
          ]
        }
      ]
    },
    "flashcards": [
      {
        "front": "Si te separas de tu adulto en una tienda, ¿cuál es la primera regla?",
        "back": "Quédate dentro de la tienda — no salgas sin tu adulto."
      },
      {
        "front": "¿A quién es seguro pedirle ayuda en una tienda?",
        "back": "A un trabajador con uniforme o gafete."
      },
      {
        "front": "¿Qué puedes decir para pedir ayuda?",
        "back": "“No encuentro a mi papá o mamá. ¿Me puede ayudar?”"
      },
      {
        "front": "Verdadero o falso: es mejor esconderse y esperar en silencio.",
        "back": "Falso — busca a alguien que te ayude para que te encuentren más rápido."
      },
      {
        "front": "¿Dónde debes quedarte una vez que encuentras a alguien que te ayuda?",
        "back": "Justo a su lado, hasta que llegue tu adulto."
      },
      {
        "front": "¿A quién debes pedirle ayuda primero, a otro cliente o a alguien del personal?",
        "back": "Lo más seguro es pedirle ayuda primero a alguien del personal con uniforme o gafete."
      }
    ],
    "video": {
      "youtubeId": "_G_t3jMTADg",
      "title": "Qué hacer si te separas de tu adulto",
      "checkpoints": [
        {
          "time": 25,
          "question": "El personaje no encuentra a su adulto en la tienda. ¿Qué debería hacer primero?",
          "choices": [
            {
              "text": "Quedarse dentro y buscar a alguien del personal.",
              "correct": true
            },
            {
              "text": "Ir a revisar el estacionamiento.",
              "correct": false
            }
          ]
        },
        {
          "time": 60,
          "question": "Alguien del personal está haciendo un anuncio. ¿Dónde debería esperar el personaje?",
          "choices": [
            {
              "text": "Justo al lado de esa persona.",
              "correct": true
            },
            {
              "text": "Caminando por otro pasillo.",
              "correct": false
            }
          ]
        }
      ]
    }
  }
};
})();
