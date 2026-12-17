window.CASE_DATA = {
  "scenes": [
    {
      "chapter": 1,
      "title": "The breach",
      "story": "The morning briefing was interrupted by an incident report: confidential information related to PROJECT NOVA had leaked. The Finance Department workstation NEXORA-F04 is now part of the inquiry. Its security records have been preserved. The first task is to establish what happened on the workstation, without assuming who was behind the keyboard.",
      "storyAr": "قاطع بلاغ أمني الاجتماع الصباحي في الرابع من ديسمبر: تسربت معلومات سرية متعلقة بمشروع PROJECT NOVA. أصبح جهاز NEXORA-F04 في قسم المالية جزءًا من التحقيق، وحُفظت سجلات أمانه. تبدأ المهمة بتوثيق النشاط المسجل على الجهاز دون افتراض هوية الشخص الذي كان يستخدمه.",
      "evidence": [
        {
          "file": "CASE_NX2411.pdf",
          "en": "Case briefing",
          "id": "NX-2411",
          "type": "PDF",
          "size": 2839,
          "sha256": "f73b8d0d9287804067cca978734a1f5be635b5b563cef23f5bf0d83e9917158a"
        },
        {
          "file": "NEXORA_Security_Filtered_2026-12-03.evtx",
          "en": "Security log — focused export",
          "id": "NX-E02-A",
          "type": "EVTX",
          "size": 1118208,
          "sha256": "2c562020d25df3f47c5702a43fc588cdcd829b8a21a0b24f172d714eb078dfb0"
        },
        {
          "file": "NEXORA_Security_Full2026-12-03.evtx",
          "en": "Security log — full export",
          "id": "NX-E02-B",
          "type": "EVTX",
          "size": 4263936,
          "sha256": "2420d0a669fc4ba94a48bfb978efcee51c65d27292976864309515bf00c9a487"
        }
      ],
      "questions": [
        {
          "en": "Which user account was associated with the confidential file access?",
          "type": "text",
          "placeholder": "username",
          "hint": "Correlate the account and the file-access event.",
          "checks": [
            "7b05128d94781769fc9bd49a68dfcb26fdb9e1bbc4909ee3b00c0fb6bfaf83f3",
            "7b05128d94781769fc9bd49a68dfcb26fdb9e1bbc4909ee3b00c0fb6bfaf83f3",
            "7b05128d94781769fc9bd49a68dfcb26fdb9e1bbc4909ee3b00c0fb6bfaf83f3"
          ]
        },
        {
          "en": "At what time did the interactive logon session associated with the confidential file access begin? (HH:MM:SS)",
          "type": "time",
          "placeholder": "HH:MM:SS or h:mm:ss PM",
          "hint": "There may be more than one successful interactive logon for the same account. First find the relevant Event 4663, then match its Subject Logon ID to the New Logon ID in Event 4624 (Logon Type 2).",
          "checks": [
            "9e0e72b55bf47867b4376ef7a206b94542af5b056dd9695fb4c510f0b012670e"
          ]
        },
        {
          "en": "What is the confidential archive filename or its full recorded path?",
          "type": "text",
          "placeholder": "filename.ext or full path",
          "hint": "Find Object Name in the relevant file-access event. Either the filename or the exact recorded full path is accepted.",
          "checks": [
            "d91c7e8033cefb6228c770dcecb642f6effecf20e4fa68c8ff81c035e1c01f86",
            "c216ab4112c8ec59a6fd6385d2274863bac768e7aafa34a38e799e2afccc097f",
            "d4b0c2a042e4d0c240fb2aa32b5de138041675732db69cb8af7c15a60fb48ed9"
          ]
        },
        {
          "en": "When was the relevant file access recorded? (HH:MM:SS)",
          "type": "time",
          "placeholder": "HH:MM:SS or h:mm:ss PM",
          "hint": "Correlate the object-access event with the account and process.",
          "checks": [
            "790b70566c2b5ec5889f949b9ea4e36ecce925408e34fceddc9a092c41442764"
          ]
        }
      ],
      "tools": [
        "event"
      ],
      "conclusion": "The logs link the file read to a specific user session by its Logon ID. Multiple successful logons can belong to the same account. These records do not establish who was physically using that account."
    },
    {
      "chapter": 2,
      "title": "A digital trace",
      "story": "The first findings establish a window of activity. More artifacts have arrived from the workstation. The next step is to examine the device records and determine whether they add a new event to the timeline.",
      "storyAr": "حددت النتائج الأولى فترة النشاط محل التحقيق. وصلت آثار رقمية إضافية من الجهاز، والمطلوب فحص سجلات الأجهزة لتحديد ما إذا كانت تضيف حدثًا جديدًا إلى الخط الزمني.",
      "evidence": [
        {
          "file": "NX-USB-001_Registry_Artifacts.zip",
          "en": "USB registry artifacts",
          "id": "NX-USB-001",
          "type": "ZIP",
          "size": 2084502,
          "sha256": "244d1345ef43032c7aafe0b7939ad9e7969516435b6187f769ea945665964cae"
        }
      ],
      "questions": [
        {
          "en": "What is the USB device model?",
          "type": "text",
          "placeholder": "Manufacturer / model",
          "hint": "Review the USB storage device records in the offline SYSTEM hive.",
          "checks": [
            "6a7743c89c085f308bc66743f5925861be80d6b6277afc93135bf57937ce551e",
            "af65e7235c451b7366f33a5d9d91d769e460101ec1eb9a39a753b6df63d90da4",
            "ff606bb65f54d2c0a66aaff1cb84974e34a88ea5a7e97c4eb90d2751840d155a",
            "6a7743c89c085f308bc66743f5925861be80d6b6277afc93135bf57937ce551e"
          ]
        },
        {
          "en": "What is the hardware serial number?",
          "type": "text",
          "placeholder": "Device serial",
          "hint": "Use the device instance identifier; the instance suffix is optional.",
          "checks": [
            "8cf317365753e4355238b6ff44ab893b5f8c3529f099b3c9b53a2df43d40e3f3",
            "2f9f90ec21935a90461ad41e2c75b43c71b97f6f63a917cebf9adb6dafe4a79c"
          ]
        },
        {
          "en": "At what local time was the device connected? (HH:MM:SS)",
          "type": "time",
          "placeholder": "HH:MM:SS or h:mm:ss PM",
          "hint": "Check the timestamp label in the registry tool. Convert UTC to case-local UTC+03:00 if necessary; the answer must be local time.",
          "checks": [
            "574a1844e79415cbf5641569733e908f7aafa71f8536b32a2886ddc51774320c"
          ]
        }
      ],
      "tools": [
        "registry"
      ],
      "conclusion": "A connected device is now part of the timeline. Connection alone is not proof that a file was copied.",
      "note": "Time-zone check: Registry Explorer may show UTC. This case uses UTC+03:00. Add 3 hours to a UTC timestamp before submitting (example: 18:00:00 UTC → 21:00:00 local). If the tool already displays local UTC+03:00, do not add the offset again."
    },
    {
      "chapter": 2,
      "title": "Execution history",
      "story": "The investigation continues with another collection from the workstation. Its contents may clarify which applications ran during the incident. Some entries reflect subsequent laboratory review rather than the original event.",
      "storyAr": "يستمر التحقيق مع مجموعة أخرى من آثار الجهاز. قد تساعد محتوياتها في تحديد التطبيقات التي شُغّلت أثناء الحادثة. بعض السجلات تعكس نشاطًا لاحقًا أثناء مراجعة المختبر، لا الحدث الأصلي.",
      "evidence": [
        {
          "file": "NX-PF-001_Prefetch.zip",
          "en": "Windows Prefetch collection",
          "id": "NX-PF-001",
          "type": "ZIP",
          "size": 2713587,
          "sha256": "cebefb2d4f44441a2db336f38eaff9e421db0963040ead12e4082e0c97626700"
        }
      ],
      "questions": [
        {
          "en": "Which command-line application appears in the relevant execution history?",
          "type": "text",
          "placeholder": "Application → .exe",
          "hint": "Focus on a command-line process related to the first workstation session.",
          "checks": [
            "5de1bde6fd083c94eaa5b742d74ff43976a95a5b12ae6e3aac4cd7486e532902",
            "04dc5b2136328a0dcb189df97734c7c72e5e1227fa0c03469a6ce608f32f1b66",
            "58c0f3ae533531c04e2df4cb934929ad36b95f52ed8c128c4b4bee602d933494",
            "c324407773ecedd154095dcb7b05755a8b316bc5d024d1b835edb6e8725bc0f3"
          ]
        },
        {
          "en": "What recorded execution time on 03 December precedes the relevant file access most closely? (HH:MM:SS)",
          "type": "time",
          "placeholder": "HH:MM:SS or h:mm:ss PM",
          "hint": "Inspect the full Last Run Times list, not only Last Run Time. Compare the older timestamps to the file-access time in your verified findings and the process-creation event.",
          "checks": [
            "c18afdeff6b9a841abd759d402356854db907f7a85aefe9cbd41db901482ce97"
          ]
        }
      ],
      "tools": [
        "prefetch"
      ],
      "conclusion": "The execution trace supports the timeline, but Prefetch does not preserve the exact command entered.",
      "note": "Prefetch retains multiple recent execution timestamps. In WinPrefetchView, Last Run Time is only the newest execution; inspect the Last Run Times list in the row or item properties. Look for events on 03 December 2026 within the earlier file-access window. Entries from subsequent review are not the incident. Make sure the selected Prefetch folder is the extracted evidence, not this computer."
    },
    {
      "chapter": 3,
      "title": "The contradiction",
      "story": "The account holder disputes the initial suspicion. An alternative account of the evening has been submitted, but a statement alone is not sufficient. Independent records have been requested from a third party.",
      "storyAr": "يعترض صاحب الحساب على الاشتباه الأولي، وقدّم رواية مختلفة عن أحداث تلك الليلة. لا تكفي الإفادة وحدها، لذلك طُلبت سجلات مستقلة من جهة خارجية للتحقق منها.",
      "evidence": [
        {
          "file": "NX-AL-001A_Receipt.pdf",
          "en": "Restaurant receipt",
          "id": "NX-AL-001A",
          "type": "PDF",
          "size": 2009,
          "sha256": "564f804fd68d85228cb77d32f2ee6804558a0bb5d46676239ef35c360810c9b5"
        },
        {
          "file": "NX-AL-001B_Reservation.pdf",
          "en": "Reservation record",
          "id": "NX-AL-001B",
          "type": "PDF",
          "size": 2187,
          "sha256": "7a2e617d6a2c9b4d51cf5aa693715c12460eb691f1d24af0ab2a1981e2d1aa90"
        },
        {
          "file": "NX-AL-002_Witness.pdf",
          "en": "Witness statement",
          "id": "NX-AL-002",
          "type": "PDF",
          "size": 2404,
          "sha256": "87a13c43e6d60fdf39e598a0e34ab6c7bed417afed8a7901db7a4a2816ca6163"
        },
        {
          "file": "NX-AL-003A_Restaurant_Entrance.jpeg",
          "en": "Entrance camera",
          "id": "NX-AL-003A",
          "type": "JPEG",
          "size": 159513,
          "sha256": "726e7ba0f22a379ec7071b22e7c23468fec42715e272c80688a1ebca05e5903c"
        },
        {
          "file": "NX-AL-003B_Restaurant_Dining.jpeg",
          "en": "Dining area camera",
          "id": "NX-AL-003B",
          "type": "JPEG",
          "size": 154518,
          "sha256": "3f770b96324d9583ef8846505682ecd5be80e464f5785a7210c39ab8e7f0c3e6"
        },
        {
          "file": "NX-AL-003C_Restaurant_Exit.jpeg",
          "en": "Exit camera",
          "id": "NX-AL-003C",
          "type": "JPEG",
          "size": 179427,
          "sha256": "05193dbd4af3d67126fe83c35993c9e396eae3ee750fbbd4ecdafd5b0b695505"
        }
      ],
      "questions": [
        {
          "en": "What time is printed on the restaurant entrance image? (HH:MM:SS)",
          "type": "time",
          "placeholder": "HH:MM:SS or h:mm:ss PM",
          "hint": "Distinguish reservation time from actual arrival.",
          "checks": [
            "e95b2b9494b94c3c1cfb2f369f4028ae72e78aa4b5b50ece5734f39929a17295"
          ]
        },
        {
          "en": "What time was the receipt issued? (HH:MM)",
          "type": "minute",
          "placeholder": "HH:MM or h:mm PM",
          "hint": "Read the transaction time on the receipt.",
          "checks": [
            "7a98c22ae38c33c9c2e582c4e09a8d4b2b7f109bcfc099cccf49d4519e774e16"
          ]
        }
      ],
      "tools": [
        "viewer"
      ],
      "conclusion": "The restaurant records support Omar’s account of the evening. Still, the timing must be checked against digital metadata."
    },
    {
      "chapter": 3,
      "title": "A moment in time",
      "story": "Another file has been added to the case. Its visible content is only one part of the evidence. Establish when it was captured and assess it alongside the records already recovered.",
      "storyAr": "أُضيف ملف آخر إلى القضية. محتواه المرئي ليس سوى جزء من الدليل؛ والمطلوب تحديد وقت التقاطه وتقييمه إلى جانب السجلات المستخرجة سابقًا.",
      "evidence": [
        {
          "file": "NX-AL-004_IMG_0312.jpg",
          "en": "Original dinner photograph",
          "id": "NX-AL-004",
          "type": "JPG",
          "size": 517865,
          "sha256": "e1410c76e2f63a3d1033a9ea89aa920ca428248206f68913af8a2801c2da553b"
        }
      ],
      "questions": [
        {
          "en": "What is the original capture date (YYYY-MM-DD)?",
          "type": "text",
          "placeholder": "YYYY-MM-DD",
          "hint": "Look for DateTimeOriginal, not file creation date.",
          "checks": [
            "a789490144f41e5e4dbecbc2061bfcd1e4741ff73530ee9117d58df1d345d326",
            "a789490144f41e5e4dbecbc2061bfcd1e4741ff73530ee9117d58df1d345d326",
            "808aab2806da56c8b8e9215130effab7cc8acde0ad49b2e18028279722e56207",
            "45593688914d06e99e3b008d8a1d25dcb73c4dc77ac6c8149fa427acc83cfd94"
          ]
        },
        {
          "en": "What is the original capture time? (HH:MM:SS)",
          "type": "time",
          "placeholder": "HH:MM:SS or h:mm:ss PM",
          "hint": "Use the original capture metadata.",
          "checks": [
            "790b70566c2b5ec5889f949b9ea4e36ecce925408e34fceddc9a092c41442764"
          ]
        },
        {
          "en": "What does the combined restaurant evidence suggest?",
          "type": "choice",
          "placeholder": "",
          "hint": "",
          "checks": [
            "66312e5e57ebd0b4fff4ef544c5a4abd86f89a0e2f003d9209dad1a641694bca"
          ],
          "options": [
            {
              "value": "proves",
              "en": "It alone proves who operated F-04."
            },
            {
              "value": "supports",
              "en": "It supports Omar’s alibi during the incident."
            },
            {
              "value": "irrelevant",
              "en": "It has no relationship to the timeline."
            }
          ]
        }
      ],
      "tools": [
        "exif"
      ],
      "conclusion": "The alibi contradicts a simple assumption that Omar operated F-04. Metadata and still images are corroboration, not absolute proof."
    },
    {
      "chapter": 4,
      "title": "Beyond the screen",
      "story": "The workstation is only part of the investigation. Corporate Security has provided a full-day access-control export. Review the records around the relevant time and establish which credentials were used.",
      "storyAr": "جهاز العمل ليس سوى جزء من التحقيق. سلّم قسم الأمن سجل الدخول الفيزيائي ليوم كامل. المطلوب مراجعة السجلات حول وقت الحادثة وتحديد بيانات الدخول المسجلة.",
      "evidence": [
        {
          "file": "NX-AC-002_Full_Day_Revised.csv",
          "en": "Full-day access control log",
          "id": "NX-AC-002",
          "type": "CSV",
          "size": 66605,
          "sha256": "6f0f76677903d28764818afb201d9c6f09bf65f0fe0403d991ba51bb33712adf"
        },
        {
          "file": "NX-AC-002_Full_Day_Report.pdf",
          "en": "Access export cover record",
          "id": "NX-AC-002",
          "type": "PDF",
          "size": 2594,
          "sha256": "775b57d77fe5ef8609620945dbf9385383ae38dfb9b59fe32b1f34aa57b4ee79"
        }
      ],
      "questions": [
        {
          "en": "What card ID entered Finance shortly before the workstation session?",
          "type": "text",
          "placeholder": "NX-AC-___",
          "hint": "Filter the finance location and relevant evening period.",
          "checks": [
            "1b97ce2a1150e219a6b8a50f124e8792a30b618ea560ec9fda3e598ae4a9a893",
            "e6489353932b602d265d253e979292ea4ba2dc3f6618a6510722b74c80abfe4b"
          ]
        },
        {
          "en": "Who is that card registered to?",
          "type": "text",
          "placeholder": "Full name",
          "hint": "Read the registered holder, not the assumed person holding the card.",
          "checks": [
            "87c20870eb5f97a84924bcec658aa82f40046a55de9506320bdc6a653d84e962",
            "a95db5b0ac159e4384ff55ef91c94a98dc563d66a88e7b027fcd5190c0f5bed5",
            "fca03ebcfe7c8e5cfc701d130287bd08dd1f312650bf70f62cde7cacc46d65da",
            "41eadf74a60b2f1c0a12cf93ccfc8ec29b646e3044eb630eac8cd7c695b8a5c4"
          ]
        }
      ],
      "tools": [
        "viewer"
      ],
      "conclusion": "A credential has been identified. The registered owner and the physical user may not be the same person."
    },
    {
      "chapter": 4,
      "title": "A second question",
      "story": "An additional security report and a corridor still have been preserved. Their relationship to the earlier access records is not yet clear. Compare the available sources before making an attribution.",
      "storyAr": "حُفظ بلاغ أمني إضافي وصورة ثابتة من الممر. لم تتضح علاقتهما بسجلات الدخول السابقة بعد، والمطلوب مقارنة المصادر المتاحة قبل نسبة الدخول إلى شخص معين.",
      "evidence": [
        {
          "file": "NX-AC-001_Missing_Access_Card_Report.pdf",
          "en": "Security incident report",
          "id": "NX-AC-001",
          "type": "PDF",
          "size": 28134,
          "sha256": "293c77c05c33fc38cc54f95785ec8516abc4be73d870bc13b6eeaf40623319d3"
        },
        {
          "file": "NX-CCTV-001_Finance_Corridor.jpeg",
          "en": "Finance corridor still",
          "id": "NX-CCTV-001",
          "type": "JPEG",
          "size": 159658,
          "sha256": "26b7aed1910dd34be5f99ca25993176f1cbe7d2346bd6583f9983e27c8c94077"
        }
      ],
      "questions": [
        {
          "en": "What does the security report establish about the card?",
          "type": "choice",
          "placeholder": "",
          "hint": "",
          "checks": [
            "ffa63583dfa6706b87d284b86b0d693a161e4840aad2c5cf6b5d27c3b9621f7d"
          ],
          "options": [
            {
              "value": "loan",
              "en": "The owner authorized a loan."
            },
            {
              "value": "missing",
              "en": "The owner reported it missing."
            },
            {
              "value": "broken",
              "en": "The card reader failed."
            }
          ]
        },
        {
          "en": "What time is displayed on the corridor still? (HH:MM:SS)",
          "type": "time",
          "placeholder": "HH:MM:SS or h:mm:ss PM",
          "hint": "Read the timestamp visible in the still image.",
          "checks": [
            "db1dcd5a05bf77fed805540391c7dadbc3413e8f4c99caecf19b513d4f713ee0"
          ]
        }
      ],
      "tools": [
        "viewer"
      ],
      "conclusion": "The missing-card report means the badge owner cannot be identified as the presenter solely from the access log."
    },
    {
      "chapter": 5,
      "title": "Another possibility",
      "story": "The evidence raises another possibility: a separate activity later in the evening. A corridor still, workstation records and an internal document are available. Determine whether the activity is relevant to the incident.",
      "storyAr": "تطرح الأدلة احتمالًا آخر يتعلق بنشاط وقع في وقت لاحق من المساء. تتوفر صورة من الممر وسجلات للجهاز ووثيقة داخلية. المطلوب تحديد مدى ارتباط النشاط بالحادثة.",
      "evidence": [
        {
          "file": "NX-CCTV-002_Finance_Corridor.jpeg",
          "en": "Later corridor image",
          "id": "NX-CCTV-002",
          "type": "JPEG",
          "size": 190629,
          "sha256": "4542a9793607a7a2e68bfe19a9555e4b8b561750ddcd26342b352b5e90534def"
        },
        {
          "file": "NEXORA_Security_Adam_2026-12-03.evtx",
          "en": "Later workstation event log",
          "id": "NX-E02-C",
          "type": "EVTX",
          "size": 1118208,
          "sha256": "2957c2f97fcf55c074439ddccb852cf99648c94b8f4ac2d54217ee724df4a16b"
        },
        {
          "file": "NX-IT-001_Maintenance_Ticket.html",
          "en": "IT maintenance authorization",
          "id": "NX-IT-001",
          "type": "HTML",
          "size": 2689,
          "sha256": "21299c86dbfe881b416e0a657d106213f2f6322eef8783e18827fdc8d5bf49f9"
        }
      ],
      "questions": [
        {
          "en": "What account was used in the later interactive logon?",
          "type": "text",
          "placeholder": "username",
          "hint": "Review the later session in the saved event log.",
          "checks": [
            "a5b503de5102501a5d61b597200b3f79f93b6650dc0173b2d2ccbcf7dd2751c4",
            "a5b503de5102501a5d61b597200b3f79f93b6650dc0173b2d2ccbcf7dd2751c4",
            "a5b503de5102501a5d61b597200b3f79f93b6650dc0173b2d2ccbcf7dd2751c4"
          ]
        },
        {
          "en": "At what local time was that logon recorded? (HH:MM:SS)",
          "type": "time",
          "placeholder": "HH:MM:SS or h:mm:ss PM",
          "hint": "Identify the successful interactive logon for the IT account.",
          "checks": [
            "8c9387d42c66b50c2b1ae8b191a4a451156845b38f6e9fe0520235ed45356db9"
          ]
        },
        {
          "en": "What was the authorized maintenance start time? (HH:MM)",
          "type": "minute",
          "placeholder": "HH:MM or h:mm PM",
          "hint": "Compare the authorization document with the workstation events.",
          "checks": [
            "903a4207be29cb52c7c28b6b3e83b7bea776a390167924fe8ff18aa325f10285"
          ]
        }
      ],
      "tools": [
        "event",
        "viewer"
      ],
      "conclusion": "His recorded activity is consistent with authorized maintenance after the file access. It does not independently exclude every possible involvement."
    },
    {
      "chapter": 6,
      "title": "The unheard voice",
      "story": "A security officer has provided an original voice message and a written statement. The recording may contain context that is not apparent on first playback. Preserve the original and assess only what can be heard reliably. Ambient music will pause here.",
      "storyAr": "قدّم أحد أفراد الأمن رسالة صوتية أصلية وإفادة مكتوبة. قد يتضمن التسجيل تفاصيل لا تظهر عند الاستماع الأول. يجب الحفاظ على الأصل وتقييم ما يمكن سماعه بوضوح فقط. تتوقف موسيقى المنصة في هذه المرحلة.",
      "evidence": [
        {
          "file": "NX-WS-001_Security_Witness_Statement.pdf",
          "en": "Security officer statement",
          "id": "NX-WS-001",
          "type": "PDF",
          "size": 28417,
          "sha256": "29f8424cf978acb742318cb94e22729545bdfcecd90f6daf569d74441b40402c"
        },
        {
          "file": "SEC_VN_03122026.wav",
          "en": "Original voice message",
          "id": "NX-AUD-001",
          "type": "WAV",
          "size": 1808134,
          "sha256": "b73706fb2798ffa430ecec3ee367993c5efc8cc709d464f8eda8e853df60d59e"
        }
      ],
      "questions": [
        {
          "en": "Which object is mentioned in the background conversation?",
          "type": "text",
          "placeholder": "Short phrase",
          "hint": "Work with a copy in Audacity. Listen for the intelligible background phrase; do not identify a speaker just by the voice.",
          "checks": [
            "4db14cf08da8e53d069f5b60abfaff6d73edca3e927da021947cfbb93f8d14f2",
            "17967d7248f40528cd8907fedaa26a878a1252ed343121259984ed8190e4c199",
            "17967d7248f40528cd8907fedaa26a878a1252ed343121259984ed8190e4c199",
            "71862a5232c0f69746aa439767f49c80c9f0b4021be1bc8e9be7040c8725be85",
            "91ab6554bb064e4c865965ea07b8840716f504dd1c059afcc29d7cc50bb90e11",
            "e392aaac2e98c6addb94cf66f988cad98b6a0185ea5c71b2f327b932bce77f83",
            "55ac1b94c2468b5ba78192f9b2f24330c36de5a918d803d1c01a5503a94d418e",
            "80962749803a37e543fc3d1f28bee42fd3ed2b5932b2298857f88410951ccee3",
            "b39b1b001e6ff5affdaa2508d9e6e411b922ca039400fad3f26af7fe64a2c760",
            "c717566a98586bc09275d6b035726ae0b282d71c360d2974343d71f754764c30",
            "c717566a98586bc09275d6b035726ae0b282d71c360d2974343d71f754764c30",
            "0012030902dd16cd76c80837b686bc83df95a7456811c095bfcb29bf000140f1",
            "e0ace54eb5671d4680f673171bf713da1e3c6149ed2348504ceef047c7f5d2d1",
            "8044239a66ed2877285bc093ee80eea212b5d21f3218d11ab5f687dea1a2f867",
            "19155dc492db17cf99d00db024ddaa92cf9072afdf8effc61b3000797799249d",
            "e138e56f4205817936c4099716b9ca91515fd2be7ae08443d8f23a5d9bd6aac4"
          ]
        }
      ],
      "tools": [
        "audacity"
      ],
      "conclusion": "The words provide a lead regarding the missing card. They do not independently establish the identity of the speaker."
    },
    {
      "chapter": 7,
      "title": "A new connection",
      "story": "Investigators have obtained further records of an earlier appointment. A statement, a still image and a personnel record are available. Their consistency must be tested independently.",
      "storyAr": "حصل فريق التحقيق على سجلات إضافية لموعد سابق. تتوفر إفادة وصورة ثابتة وسجل للموظفين، والمطلوب اختبار مدى توافق هذه المصادر بصورة مستقلة.",
      "evidence": [
        {
          "file": "NX-WS-002_Maya_Supplement.pdf",
          "en": "Supplementary statement",
          "id": "NX-WS-002",
          "type": "PDF",
          "size": 27504,
          "sha256": "93b7eb54e6cb59baea2788d08192efa45b51d05c0e7fe3f0df74c1e139056245"
        },
        {
          "file": "NX-CCTV-003_Meeting_Room.jpeg",
          "en": "Meeting-room still",
          "id": "NX-CCTV-003",
          "type": "JPEG",
          "size": 133355,
          "sha256": "2d2da506757e70cb691a7c0a1364cd77051254e38be5708ae5052498d599cf6f"
        },
        {
          "file": "NX-HR-001_Contractor_Record.pdf",
          "en": "Personnel record",
          "id": "NX-HR-001",
          "type": "PDF",
          "size": 1913,
          "sha256": "ff31c34782d54e8fa511a58836d766dbc84bcc2380978d646908366257bc9f7b"
        },
        {
          "file": "NX-CCTV-001_Review_Record.pdf",
          "en": "Security image review",
          "id": "NX-CCTV-001",
          "type": "PDF",
          "size": 2613,
          "sha256": "b996072cfe64ac1d8ade532d27f3b81cb608fc88cd6df804e79ca3b0ff42982e"
        }
      ],
      "questions": [
        {
          "en": "Who attended the afternoon meeting with Maya?",
          "type": "text",
          "placeholder": "Full name",
          "hint": "Compare the statement and personnel record.",
          "checks": [
            "f9ef0e6c99214b79971813fd08e404b7623f00475efe996d555fddb86af24913",
            "a56c36f9095e3a50d3c239f13563afc9cccc93bfef0d469e7dbd4977a68ceef6",
            "d4ad87790839e620660ab542bc028c34c2988ade70c7645d8d71f08a5ae41f50",
            "7983e6e3ae806980afb0865a2afae287251cf1c76a700c80b6eb140a5fa39b51"
          ]
        },
        {
          "en": "At what time was the visitor appointment recorded in the contractor register? (HH:MM)",
          "type": "minute",
          "placeholder": "HH:MM or h:mm PM",
          "hint": "Use the visitor appointment entry, not the date the statement was signed.",
          "checks": [
            "e1406f532a84b02f7b7645f2c4041c0dc25c70f10a5f0bb769efa589bcbf492f"
          ]
        },
        {
          "en": "On what date did the contractor’s contract end? (YYYY-MM-DD)",
          "type": "text",
          "placeholder": "YYYY-MM-DD",
          "hint": "Compare the contract dates with the case date.",
          "checks": [
            "b7720f485fe883b8b1ea982cb80dafd2c7884934faa05f3b1a5617b6ccbab227",
            "85acb3c10e7359034e75f52c9f55e174c668814b15cf89c8063529e3557839ed",
            "b4d18837f0cb765e1122b2bc793f7b2f3ae025019d54658e025f48e4cca738ed",
            "807d855c909b60f261e8a4df961e83524e43034a1ae46de33c64807f80d6fade",
            "dfe58e2896a25b660d28094dcc73136f4622eb3c399c8da96df10ebac6c820db"
          ]
        },
        {
          "en": "What does the meeting still establish?",
          "type": "choice",
          "placeholder": "",
          "hint": "",
          "checks": [
            "0fd924362117d03662f0e86e580ab01c70d3fa88dbffce4224017e86e5fbad52"
          ],
          "options": [
            {
              "value": "theft",
              "en": "It proves that the badge was stolen."
            },
            {
              "value": "meeting",
              "en": "It corroborates that the meeting occurred."
            },
            {
              "value": "identity",
              "en": "It identifies the masked figure conclusively."
            }
          ]
        }
      ],
      "tools": [
        "viewer"
      ],
      "conclusion": "The records establish a connection worth investigating. One digital identifier collected earlier has not yet been associated with a registered holder."
    },
    {
      "chapter": 7,
      "title": "The final connection",
      "story": "The final records have arrived from IT. Revisit earlier identifiers and determine which entries, if any, match the evidence. The case is nearly ready for a reasoned conclusion.",
      "storyAr": "وصلت السجلات الأخيرة من قسم تقنية المعلومات. حان وقت مراجعة المعرّفات المستخرجة سابقًا وتحديد السجلات التي تتطابق معها، إن وُجدت، قبل الوصول إلى الاستنتاج النهائي.",
      "evidence": [
        {
          "file": "NX-IT-002_Removable_Media_Register.csv",
          "en": "Removable-media inventory",
          "id": "NX-IT-002",
          "type": "CSV",
          "size": 971,
          "sha256": "98a254dd14f7a37163596092b2048d0e0bc609842043295882185c61a6c77726"
        }
      ],
      "questions": [
        {
          "en": "What asset ID matches the device hardware serial from your earlier findings?",
          "type": "text",
          "placeholder": "NX-USB-___",
          "hint": "Compare exact identifiers rather than matching the manufacturer or model alone.",
          "checks": [
            "adeede8073d9630f2842168ff31777c15d9cfaf8e2989dc5ca8821bf4c43d971"
          ]
        },
        {
          "en": "Who was the registered holder of the USB device identified earlier?",
          "type": "text",
          "placeholder": "Full name",
          "hint": "Retrieve the serial from your findings or Evidence Locker, then compare with the register.",
          "checks": [
            "f9ef0e6c99214b79971813fd08e404b7623f00475efe996d555fddb86af24913",
            "a56c36f9095e3a50d3c239f13563afc9cccc93bfef0d469e7dbd4977a68ceef6",
            "d4ad87790839e620660ab542bc028c34c2988ade70c7645d8d71f08a5ae41f50",
            "7983e6e3ae806980afb0865a2afae287251cf1c76a700c80b6eb140a5fa39b51"
          ]
        },
        {
          "en": "What was the scheduled return date for the matching asset? (YYYY-MM-DD)",
          "type": "text",
          "placeholder": "YYYY-MM-DD",
          "hint": "Read the return-due column for the matched row.",
          "checks": [
            "b7720f485fe883b8b1ea982cb80dafd2c7884934faa05f3b1a5617b6ccbab227",
            "85acb3c10e7359034e75f52c9f55e174c668814b15cf89c8063529e3557839ed",
            "b4d18837f0cb765e1122b2bc793f7b2f3ae025019d54658e025f48e4cca738ed",
            "807d855c909b60f261e8a4df961e83524e43034a1ae46de33c64807f80d6fade",
            "dfe58e2896a25b660d28094dcc73136f4622eb3c399c8da96df10ebac6c820db"
          ]
        },
        {
          "en": "What was the status of the matching device?",
          "type": "choice",
          "placeholder": "",
          "hint": "",
          "checks": [
            "7038dedb22f1eafb467ac263ceaf9dc55327f339c1dcae858b0bd9675aa71fd5"
          ],
          "options": [
            {
              "value": "returned",
              "en": "Returned"
            },
            {
              "value": "overdue",
              "en": "Return overdue"
            },
            {
              "value": "available",
              "en": "Available"
            }
          ]
        }
      ],
      "tools": [
        "viewer"
      ],
      "conclusion": "The strongest hypothesis must now be established by combining independent evidence. An inventory assignment alone is not proof of who used the device."
    }
  ],
  "toolkit": [
    {
      "id": "event",
      "name": "Windows Event Viewer",
      "description": "Open saved EVTX files. Built into Windows.",
      "kind": "Built in",
      "url": null,
      "how": "Search for Event Viewer in the Windows Start menu. Open a saved log from the Action menu."
    },
    {
      "id": "registry",
      "name": "Registry Explorer",
      "description": "Analyze an offline Windows SYSTEM hive.",
      "kind": "Official download",
      "url": "https://ericzimmerman.github.io/",
      "how": "Locate Registry Explorer on the official page. Follow the publisher’s runtime requirements; extract the ZIP before use."
    },
    {
      "id": "prefetch",
      "name": "WinPrefetchView",
      "description": "Read Windows Prefetch files.",
      "kind": "Portable",
      "url": "https://www.nirsoft.net/utils/win_prefetch_view.html",
      "hashUrl": "https://www.nirsoft.net/hash_check/?software=winprefetchview",
      "how": "For 64-bit Windows, download the x64 ZIP, verify the publisher checksum, then extract it."
    },
    {
      "id": "exif",
      "name": "ExifTool",
      "description": "Inspect original metadata in a JPEG.",
      "kind": "Portable",
      "url": "https://exiftool.org/",
      "how": "Choose the Windows executable package and keep its supporting files together. Open CMD inside the extracted folder."
    },
    {
      "id": "audacity",
      "name": "Audacity",
      "description": "Listen to and enhance a working copy of the original WAV.",
      "kind": "Official download",
      "url": "https://www.audacityteam.org/download/windows/",
      "how": "Install the Windows build appropriate for your computer. Keep the original WAV untouched."
    },
    {
      "id": "viewer",
      "name": "CSV, PDF & image viewers",
      "description": "Review documents, tables and still images.",
      "kind": "Built in / installed",
      "url": null,
      "how": "Use a spreadsheet or text viewer for CSV, and your browser for PDF and images."
    }
  ],
  "verdict": {
    "suspectCheck": "a56c36f9095e3a50d3c239f13563afc9cccc93bfef0d469e7dbd4977a68ceef6",
    "evidenceCheck": "8e41c78942dc50f2c31a88265c1450bc54e9b70f05d355d028e05772261d932d",
    "evidence": [
      {
        "id": "serial",
        "en": "USB serial & inventory assignment"
      },
      {
        "id": "card",
        "en": "Missing-card record & background conversation"
      },
      {
        "id": "meeting",
        "en": "Meeting statement & personnel record"
      },
      {
        "id": "dinner",
        "en": "Restaurant receipt alone"
      },
      {
        "id": "adam",
        "en": "Adam’s maintenance ticket alone"
      }
    ],
    "people": [
      {
        "id": "omar",
        "name": "Omar Nasser",
        "job": "Finance Analyst",
        "image": "Omar_Nasser.png"
      },
      {
        "id": "adam",
        "name": "Adam Khalil",
        "job": "IT Support Specialist",
        "image": "Adam_Khalil.png"
      },
      {
        "id": "maya",
        "name": "Maya Haddad",
        "job": "Procurement Officer",
        "image": "Maya_Haddad.png"
      },
      {
        "id": "nabil",
        "name": "Nabil Qasem",
        "job": "Former Contractor",
        "image": "Nabil_Qasem.png"
      }
    ]
  }
};
