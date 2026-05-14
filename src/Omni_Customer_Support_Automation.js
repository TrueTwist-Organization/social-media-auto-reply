const workflow = 
{
  "name": "Omni Customer Support Automation",
  "nodes": [
    {
      "parameters": {
        "httpMethod": "POST",
        "path": "whatsapp",
        "responseMode": "responseNode",
        "options": {}
      },
      "id": "d3ef65fa-fca7-42c2-a72b-da6062c8b559",
      "name": "WhatsApp Webhook",
      "type": "n8n-nodes-base.webhook",
      "typeVersion": 2.1,
      "position": [
        240,
        208
      ],
      "webhookId": "60d50880-ad40-49e1-85b5-0c51502be4f1"
    },
    {
      "parameters": {
        "assignments": {
          "assignments": [
            {
              "id": "1",
              "name": "channel",
              "value": "whatsapp",
              "type": "string"
            },
            {
              "id": "2",
              "name": "senderId",
              "value": "={{ $json.body.entry[0].changes[0].value.messages[0].from }}",
              "type": "string"
            },
            {
              "id": "3",
              "name": "senderName",
              "value": "={{ $json.body.entry[0].changes[0].value.contacts?.[0]?.profile?.name ?? \"Customer\" }}",
              "type": "string"
            },
            {
              "id": "4",
              "name": "messageText",
              "value": "={{ $json.body.entry[0].changes[0].value.messages[0].text.body }}",
              "type": "string"
            },
            {
              "id": "5",
              "name": "timestamp",
              "value": "={{ $json.body.entry[0].changes[0].value.messages[0].timestamp }}",
              "type": "string"
            },
            {
              "id": "6",
              "name": "businessId",
              "value": "={{ $json.body.entry[0].id }}",
              "type": "string"
            },
            {
              "id": "7",
              "name": "messageId",
              "value": "={{ $json.body.entry[0].changes[0].value.messages[0].id }}",
              "type": "string"
            }
          ]
        },
        "options": {}
      },
      "id": "58625d65-ef4e-4830-b92d-6e8ed05707c4",
      "name": "Parse WhatsApp Message",
      "type": "n8n-nodes-base.set",
      "typeVersion": 3.4,
      "position": [
        688,
        400
      ]
    },
    {
      "parameters": {
        "numberInputs": 3
      },
      "id": "1c2a2798-d7ad-4f71-8eb5-a23b4778a3dd",
      "name": "Merge All Channels",
      "type": "n8n-nodes-base.merge",
      "typeVersion": 3.2,
      "position": [
        1360,
        768
      ]
    },
    {
      "parameters": {
        "httpMethod": "POST",
        "path": "instagram",
        "responseMode": "responseNode",
        "options": {}
      },
      "id": "344b1d1b-5eb6-4cfe-934c-983350e703ea",
      "name": "Instagram Webhook",
      "type": "n8n-nodes-base.webhook",
      "typeVersion": 2.1,
      "position": [
        240,
        592
      ],
      "webhookId": "aadaeef6-80aa-43ef-bdc8-971a989d16f7"
    },
    {
      "parameters": {
        "assignments": {
          "assignments": [
            {
              "id": "1",
              "name": "channel",
              "value": "instagram",
              "type": "string"
            },
            {
              "id": "2",
              "name": "senderId",
              "value": "={{ $json.body.entry[0].messaging[0].sender.id }}",
              "type": "string"
            },
            {
              "id": "3",
              "name": "senderName",
              "value": "={{ $json.body.entry[0].messaging[0].sender?.username ?? \"Instagram User\" }}",
              "type": "string"
            },
            {
              "id": "4",
              "name": "messageText",
              "value": "={{ $json.body.entry[0].messaging[0].message.text }}",
              "type": "string"
            },
            {
              "id": "5",
              "name": "timestamp",
              "value": "={{ $json.body.entry[0].messaging[0].timestamp }}",
              "type": "string"
            },
            {
              "id": "6",
              "name": "businessId",
              "value": "={{ $json.body.entry[0].id }}",
              "type": "string"
            },
            {
              "id": "7",
              "name": "messageId",
              "value": "={{ $json.body.entry[0].messaging[0].message.mid }}",
              "type": "string"
            }
          ]
        },
        "options": {}
      },
      "id": "5060228f-09fb-4023-82fe-3d95a251b7ea",
      "name": "Parse Instagram Message",
      "type": "n8n-nodes-base.set",
      "typeVersion": 3.4,
      "position": [
        688,
        784
      ]
    },
    {
      "parameters": {
        "httpMethod": "POST",
        "path": "facebook",
        "responseMode": "responseNode",
        "options": {}
      },
      "id": "a7e10269-cebd-4ea9-af22-8981d73145c1",
      "name": "Facebook Messenger Webhook",
      "type": "n8n-nodes-base.webhook",
      "typeVersion": 2.1,
      "position": [
        240,
        976
      ],
      "webhookId": "91e64912-6392-46b5-87b5-77196073a35e"
    },
    {
      "parameters": {
        "assignments": {
          "assignments": [
            {
              "id": "1",
              "name": "channel",
              "value": "facebook",
              "type": "string"
            },
            {
              "id": "2",
              "name": "senderId",
              "value": "={{ $json.body.entry[0].messaging[0].sender.id }}",
              "type": "string"
            },
            {
              "id": "3",
              "name": "senderName",
              "value": "Facebook User",
              "type": "string"
            },
            {
              "id": "4",
              "name": "messageText",
              "value": "={{ $json.body.entry[0].messaging[0].message.text }}",
              "type": "string"
            },
            {
              "id": "5",
              "name": "timestamp",
              "value": "={{ $json.body.entry[0].messaging[0].timestamp }}",
              "type": "string"
            },
            {
              "id": "6",
              "name": "businessId",
              "value": "={{ $json.body.entry[0].id }}",
              "type": "string"
            },
            {
              "id": "7",
              "name": "messageId",
              "value": "={{ $json.body.entry[0].messaging[0].message.mid }}",
              "type": "string"
            }
          ]
        },
        "options": {}
      },
      "id": "d447cea3-cef4-453b-ae1e-d0dcb1f976fa",
      "name": "Parse Facebook Message",
      "type": "n8n-nodes-base.set",
      "typeVersion": 3.4,
      "position": [
        688,
        1168
      ]
    },
    {
      "parameters": {
        "rules": {
          "values": [
            {
              "conditions": {
                "conditions": [
                  {
                    "leftValue": "={{ $json.messageText.toLowerCase() }}",
                    "rightValue": "order|book|interested|yes send|karna hai",
                    "operator": {
                      "type": "string",
                      "operation": "regex"
                    }
                  }
                ]
              },
              "renameOutput": true,
              "outputKey": "Hot Lead"
            },
            {
              "conditions": {
                "conditions": [
                  {
                    "leftValue": "={{ $json.messageText.toLowerCase() }}",
                    "rightValue": "call|complaint|problem|refund|talk to human|help",
                    "operator": {
                      "type": "string",
                      "operation": "regex"
                    }
                  }
                ]
              },
              "renameOutput": true,
              "outputKey": "Human Handover"
            },
            {
              "conditions": {
                "conditions": [
                  {
                    "leftValue": "={{ $json.messageText.toLowerCase() }}",
                    "rightValue": "timing|address|location|contact|price|kitne|kya hai",
                    "operator": {
                      "type": "string",
                      "operation": "regex"
                    }
                  }
                ]
              },
              "renameOutput": true,
              "outputKey": "FAQ Query"
            }
          ]
        },
        "options": {
          "fallbackOutput": "extra",
          "renameFallbackOutput": "General Query"
        }
      },
      "id": "1885c97f-b618-4c5a-8b38-d61ff4a4572f",
      "name": "Check Message Intent",
      "type": "n8n-nodes-base.switch",
      "typeVersion": 3.4,
      "position": [
        1808,
        752
      ]
    },
    {
      "parameters": {
        "respondWith": "json",
        "responseBody": "={{ { \"status\": \"success\" } }}",
        "options": {}
      },
      "id": "3dffee2a-4d1a-4f54-8789-cf942322d58a",
      "name": "Respond WhatsApp Webhook",
      "type": "n8n-nodes-base.respondToWebhook",
      "typeVersion": 1.5,
      "position": [
        2704,
        496
      ]
    },
    {
      "parameters": {
        "respondWith": "json",
        "responseBody": "={{ { \"status\": \"success\" } }}",
        "options": {}
      },
      "id": "a241b7d8-1738-45c6-aa4c-1b88dee48632",
      "name": "Respond Instagram Webhook",
      "type": "n8n-nodes-base.respondToWebhook",
      "typeVersion": 1.5,
      "position": [
        2704,
        688
      ]
    },
    {
      "parameters": {
        "respondWith": "json",
        "responseBody": "={{ { \"status\": \"success\" } }}",
        "options": {}
      },
      "id": "0f8834ce-d8b9-4432-9a84-1236332bff62",
      "name": "Respond Facebook Webhook",
      "type": "n8n-nodes-base.respondToWebhook",
      "typeVersion": 1.5,
      "position": [
        2480,
        688
      ]
    },
    {
      "parameters": {
        "rule": {
          "interval": [
            {
              "triggerAtHour": 21
            }
          ]
        }
      },
      "id": "644cb6a3-ebf6-40e6-9e4f-68bf849a05b7",
      "name": "Daily Report Schedule",
      "type": "n8n-nodes-base.scheduleTrigger",
      "typeVersion": 1.3,
      "position": [
        240,
        1584
      ]
    },
    {
      "parameters": {},
      "id": "d323c68d-7013-4edd-a300-64a162949053",
      "name": "Merge Report Data",
      "type": "n8n-nodes-base.merge",
      "typeVersion": 3.2,
      "position": [
        688,
        1488
      ]
    },
    {
      "parameters": {
        "assignments": {
          "assignments": [
            {
              "id": "1",
              "name": "totalMessages",
              "value": "={{ $(\"Get Today Messages\").all().length }}",
              "type": "number"
            },
            {
              "id": "2",
              "name": "hotLeads",
              "value": "={{ $(\"Get Today Hot Leads\").all().length }}",
              "type": "number"
            },
            {
              "id": "3",
              "name": "pendingTickets",
              "value": "={{ $(\"Get Today Tickets\").all().length }}",
              "type": "number"
            },
            {
              "id": "4",
              "name": "reportDate",
              "value": "={{ $now.toFormat(\"dd MMM yyyy\") }}",
              "type": "string"
            },
            {
              "id": "5",
              "name": "reportHtml",
              "value": "={{ \"<h2>📊 Daily Business Report</h2><p><strong>Date:</strong> \" + $now.toFormat(\"dd MMM yyyy\") + \"</p><ul><li>📨 Total Messages: \" + $(\"Get Today Messages\").all().length + \"</li><li>🔥 Hot Leads: \" + $(\"Get Today Hot Leads\").all().length + \"</li><li>⚠️ Pending Tickets: \" + $(\"Get Today Tickets\").all().length + \"</li></ul><p>Keep up the great work!</p>\" }}",
              "type": "string"
            }
          ]
        },
        "options": {}
      },
      "id": "7001eb93-dce3-4ad4-b562-3a84fc1eefe4",
      "name": "Generate Daily Report",
      "type": "n8n-nodes-base.set",
      "typeVersion": 3.4,
      "position": [
        912,
        1488
      ]
    },
    {
      "parameters": {
        "content": "## 🎬 DEMO MODE\n\nAll external services replaced with mock nodes:\n\n✅ No credentials required\n✅ No API calls\n✅ Console logging enabled\n✅ Sample data included\n\nTest the workflow by sending webhook payloads to:\n- /whatsapp\n- /instagram\n- /facebook",
        "height": 500,
        "width": 300,
        "color": 2
      },
      "id": "23d9f408-62c5-4c42-8d02-f6e90657c9ae",
      "name": "Sticky Note 1d378f1c",
      "type": "n8n-nodes-base.stickyNote",
      "typeVersion": 1,
      "position": [
        480,
        -48
      ]
    },
    {
      "parameters": {
        "content": "## 📊 MOCK DATABASE\n\nAll database operations use:\n- Code nodes for logging\n- Set nodes for mock data\n- Console output for verification\n\nCheck execution logs to see saved data",
        "height": 400,
        "width": 900,
        "color": 3
      },
      "id": "8bd88777-53d1-467b-9bbe-ac6ed30bfe0d",
      "name": "Sticky Note 24fddeb2",
      "type": "n8n-nodes-base.stickyNote",
      "typeVersion": 1,
      "position": [
        1408,
        576
      ]
    },
    {
      "parameters": {
        "content": "## 🤖 MOCK AI REPLIES\n\nAI replaced with preset responses:\n\nReturns friendly Hindi/English messages\nNo OpenAI API needed\nInstant responses",
        "height": 200,
        "width": 300,
        "color": 4
      },
      "id": "e0b0092e-37d3-4967-b0b9-85c15c8655a3",
      "name": "Sticky Note 02592a2d",
      "type": "n8n-nodes-base.stickyNote",
      "typeVersion": 1,
      "position": [
        1696,
        864
      ]
    },
    {
      "parameters": {
        "content": "## 📈 MOCK DAILY REPORTS\n\nSchedule runs at 9 PM daily\nMock notifications via console\nSample metrics included\n\nManually trigger to test",
        "height": 400,
        "width": 1800,
        "color": 5
      },
      "id": "9143081a-339f-46da-93dc-031530ae29b3",
      "name": "Sticky Note 33b2aa10",
      "type": "n8n-nodes-base.stickyNote",
      "typeVersion": 1,
      "position": [
        -48,
        1152
      ]
    },
    {
      "parameters": {
        "conditions": {
          "options": {
            "caseSensitive": true,
            "leftValue": "",
            "typeValidation": "strict"
          },
          "conditions": [
            {
              "id": "1",
              "leftValue": "={{ $json.body?.entry?.[0]?.changes?.[0]?.value?.messages?.[0]?.from }}",
              "rightValue": "",
              "operator": {
                "type": "string",
                "operation": "exists"
              }
            },
            {
              "id": "2",
              "leftValue": "={{ $json.body?.entry?.[0]?.changes?.[0]?.value?.messages?.[0]?.text?.body }}",
              "rightValue": "",
              "operator": {
                "type": "string",
                "operation": "exists"
              }
            }
          ],
          "combinator": "and"
        },
        "options": {}
      },
      "id": "80a2eb3b-f68b-435f-8559-a3f02d9ef559",
      "name": "Validate WhatsApp Payload",
      "type": "n8n-nodes-base.filter",
      "typeVersion": 2.3,
      "position": [
        464,
        208
      ]
    },
    {
      "parameters": {
        "respondWith": "json",
        "responseBody": "={{ { \"status\": \"error\", \"message\": \"Invalid payload\" } }}",
        "options": {
          "responseCode": 400
        }
      },
      "id": "b4de1f6f-5c22-4364-ab15-2941ab41e7b2",
      "name": "Respond Invalid Webhook",
      "type": "n8n-nodes-base.respondToWebhook",
      "typeVersion": 1.5,
      "position": [
        688,
        208
      ]
    },
    {
      "parameters": {
        "conditions": {
          "options": {
            "caseSensitive": true,
            "leftValue": "",
            "typeValidation": "strict"
          },
          "conditions": [
            {
              "id": "1",
              "leftValue": "={{ $input.all().length }}",
              "rightValue": 0,
              "operator": {
                "type": "number",
                "operation": "equals"
              }
            }
          ],
          "combinator": "and"
        },
        "options": {}
      },
      "id": "ef6c804c-051c-4d83-91da-560c6c641806",
      "name": "Filter New Messages",
      "type": "n8n-nodes-base.filter",
      "typeVersion": 2.3,
      "position": [
        1136,
        400
      ]
    },
    {
      "parameters": {
        "conditions": {
          "options": {
            "caseSensitive": true,
            "leftValue": "",
            "typeValidation": "strict"
          },
          "conditions": [
            {
              "id": "1",
              "leftValue": "={{ $json.body?.entry?.[0]?.messaging?.[0]?.sender?.id }}",
              "rightValue": "",
              "operator": {
                "type": "string",
                "operation": "exists"
              }
            },
            {
              "id": "2",
              "leftValue": "={{ $json.body?.entry?.[0]?.messaging?.[0]?.message?.text }}",
              "rightValue": "",
              "operator": {
                "type": "string",
                "operation": "exists"
              }
            }
          ],
          "combinator": "and"
        },
        "options": {}
      },
      "id": "39a4b01f-7533-47fc-83b0-1d46412544dc",
      "name": "Validate Instagram Payload",
      "type": "n8n-nodes-base.filter",
      "typeVersion": 2.3,
      "position": [
        464,
        592
      ]
    },
    {
      "parameters": {
        "conditions": {
          "options": {
            "caseSensitive": true,
            "leftValue": "",
            "typeValidation": "strict"
          },
          "conditions": [
            {
              "id": "1",
              "leftValue": "={{ $input.all().length }}",
              "rightValue": 0,
              "operator": {
                "type": "number",
                "operation": "equals"
              }
            }
          ],
          "combinator": "and"
        },
        "options": {}
      },
      "id": "ba1db4e9-47a8-4b65-9c63-5593d987047a",
      "name": "Filter New Instagram",
      "type": "n8n-nodes-base.filter",
      "typeVersion": 2.3,
      "position": [
        1136,
        784
      ]
    },
    {
      "parameters": {
        "respondWith": "json",
        "responseBody": "={{ { \"status\": \"error\", \"message\": \"Invalid Instagram payload\" } }}",
        "options": {
          "responseCode": 400
        }
      },
      "id": "2347c3a4-177d-490e-8ee1-62c09b6a51de",
      "name": "Respond Invalid Instagram",
      "type": "n8n-nodes-base.respondToWebhook",
      "typeVersion": 1.5,
      "position": [
        688,
        592
      ]
    },
    {
      "parameters": {
        "conditions": {
          "options": {
            "caseSensitive": true,
            "leftValue": "",
            "typeValidation": "strict"
          },
          "conditions": [
            {
              "id": "1",
              "leftValue": "={{ $json.body?.entry?.[0]?.messaging?.[0]?.sender?.id }}",
              "rightValue": "",
              "operator": {
                "type": "string",
                "operation": "exists"
              }
            },
            {
              "id": "2",
              "leftValue": "={{ $json.body?.entry?.[0]?.messaging?.[0]?.message?.text }}",
              "rightValue": "",
              "operator": {
                "type": "string",
                "operation": "exists"
              }
            }
          ],
          "combinator": "and"
        },
        "options": {}
      },
      "id": "6a173d89-57af-4c55-937a-a77c345bcc97",
      "name": "Validate Facebook Payload",
      "type": "n8n-nodes-base.filter",
      "typeVersion": 2.3,
      "position": [
        464,
        976
      ]
    },
    {
      "parameters": {
        "conditions": {
          "options": {
            "caseSensitive": true,
            "leftValue": "",
            "typeValidation": "strict"
          },
          "conditions": [
            {
              "id": "1",
              "leftValue": "={{ $input.all().length }}",
              "rightValue": 0,
              "operator": {
                "type": "number",
                "operation": "equals"
              }
            }
          ],
          "combinator": "and"
        },
        "options": {}
      },
      "id": "62ef4b4d-01b1-4c2c-86be-df9433369e44",
      "name": "Filter New Facebook",
      "type": "n8n-nodes-base.filter",
      "typeVersion": 2.3,
      "position": [
        1136,
        1168
      ]
    },
    {
      "parameters": {
        "respondWith": "json",
        "responseBody": "={{ { \"status\": \"error\", \"message\": \"Invalid Facebook payload\" } }}",
        "options": {
          "responseCode": 400
        }
      },
      "id": "cc823ba5-d51f-4fd1-850a-9cab4518b915",
      "name": "Respond Invalid Facebook",
      "type": "n8n-nodes-base.respondToWebhook",
      "typeVersion": 1.5,
      "position": [
        688,
        976
      ]
    },
    {
      "parameters": {
        "assignments": {
          "assignments": []
        },
        "options": {}
      },
      "id": "83264da0-fa62-441c-9195-6187dc6f4595",
      "name": "Check Duplicate Message (Mock)",
      "type": "n8n-nodes-base.set",
      "typeVersion": 3.4,
      "position": [
        912,
        400
      ]
    },
    {
      "parameters": {
        "assignments": {
          "assignments": []
        },
        "options": {}
      },
      "id": "59751478-ebcb-4319-8b36-b04f20f7326a",
      "name": "Check Duplicate Instagram (Mock)",
      "type": "n8n-nodes-base.set",
      "typeVersion": 3.4,
      "position": [
        912,
        784
      ]
    },
    {
      "parameters": {
        "assignments": {
          "assignments": []
        },
        "options": {}
      },
      "id": "dcd24307-e2e2-4f5a-9111-7836b1032183",
      "name": "Check Duplicate Facebook (Mock)",
      "type": "n8n-nodes-base.set",
      "typeVersion": 3.4,
      "position": [
        912,
        1168
      ]
    },
    {
      "parameters": {
        "assignments": {
          "assignments": [
            {
              "id": "1",
              "name": "count",
              "value": 45,
              "type": "number"
            }
          ]
        },
        "options": {}
      },
      "id": "7a0d4e65-cc37-4a8c-8b28-e100881a1d9a",
      "name": "Get Today Messages (Mock)",
      "type": "n8n-nodes-base.set",
      "typeVersion": 3.4,
      "position": [
        464,
        1392
      ]
    },
    {
      "parameters": {
        "assignments": {
          "assignments": [
            {
              "id": "1",
              "name": "count",
              "value": 12,
              "type": "number"
            }
          ]
        },
        "options": {}
      },
      "id": "4bc807f6-f1a0-40d4-bf8b-a960a78820b6",
      "name": "Get Today Hot Leads (Mock)",
      "type": "n8n-nodes-base.set",
      "typeVersion": 3.4,
      "position": [
        464,
        1584
      ]
    },
    {
      "parameters": {
        "assignments": {
          "assignments": [
            {
              "id": "1",
              "name": "count",
              "value": 3,
              "type": "number"
            }
          ]
        },
        "options": {}
      },
      "id": "a13729dc-0e77-4e41-89fd-9cff329322ab",
      "name": "Get Today Tickets (Mock)",
      "type": "n8n-nodes-base.set",
      "typeVersion": 3.4,
      "position": [
        464,
        1776
      ]
    },
    {
      "parameters": {
        "jsCode": "console.log(\"[DEMO] Saved message:\", $input.all()[0].json);\nreturn $input.all();"
      },
      "id": "b4feb123-45fd-40f1-8184-a63edab73125",
      "name": "Save Message to Database (Mock)",
      "type": "n8n-nodes-base.code",
      "typeVersion": 2,
      "position": [
        1584,
        784
      ]
    },
    {
      "parameters": {
        "jsCode": "console.log(\"[DEMO] Saved hot lead:\", $input.all()[0].json);\nreturn $input.all();"
      },
      "id": "5c565c66-2dad-47c8-825c-a33607782960",
      "name": "Save Hot Lead (Mock)",
      "type": "n8n-nodes-base.code",
      "typeVersion": 2,
      "position": [
        2032,
        304
      ]
    },
    {
      "parameters": {
        "jsCode": "const msg = `🔥 HOT LEAD ALERT!\n\nCustomer: ${$input.all()[0].json.senderName}\nChannel: ${$input.all()[0].json.channel}\nMessage: ${$input.all()[0].json.messageText}\n\nRespond immediately!`;\nconsole.log(\"[DEMO] Telegram notification:\", msg);\nreturn $input.all();"
      },
      "id": "191a9ed2-4d78-4a7c-8a43-5ff13e1f7b66",
      "name": "Notify Owner - Hot Lead (Mock)",
      "type": "n8n-nodes-base.code",
      "typeVersion": 2,
      "position": [
        2256,
        304
      ]
    },
    {
      "parameters": {
        "jsCode": "const reply = \"Thank you for your interest! 🎉\\n\\nOur team will contact you shortly.\\n\\nधन्यवाद! हमारी टीम जल्द ही आपसे संपर्क करेगी.\";\nconsole.log(\"[DEMO] Sent reply:\", reply);\nreturn [{ json: { status: \"success\", reply: reply } }];"
      },
      "id": "81f8adde-8f47-4adf-9354-4cc7cb0f0810",
      "name": "Reply to Hot Lead (Mock)",
      "type": "n8n-nodes-base.code",
      "typeVersion": 2,
      "position": [
        2480,
        304
      ]
    },
    {
      "parameters": {
        "assignments": {
          "assignments": [
            {
              "id": "1",
              "name": "ticketId",
              "value": "={{ \"TKT-\" + Math.floor(Math.random() * 10000) }}",
              "type": "string"
            },
            {
              "id": "2",
              "name": "senderName",
              "value": "={{ $json.senderName }}",
              "type": "string"
            },
            {
              "id": "3",
              "name": "channel",
              "value": "={{ $json.channel }}",
              "type": "string"
            },
            {
              "id": "4",
              "name": "message",
              "value": "={{ $json.messageText }}",
              "type": "string"
            }
          ]
        },
        "options": {}
      },
      "id": "d1a9353c-a406-4769-9760-9b21a0fd53f4",
      "name": "Create Support Ticket (Mock)",
      "type": "n8n-nodes-base.set",
      "typeVersion": 3.4,
      "position": [
        2032,
        496
      ]
    },
    {
      "parameters": {
        "jsCode": "const msg = `⚠️ URGENT TICKET CREATED\n\nTicket: ${$input.all()[0].json.ticketId}\nCustomer: ${$input.all()[0].json.senderName}\nChannel: ${$input.all()[0].json.channel}\nMessage: ${$input.all()[0].json.message}\n\nPlease respond immediately!`;\nconsole.log(\"[DEMO] Telegram notification:\", msg);\nreturn $input.all();"
      },
      "id": "c68b0b92-247c-46b8-8b93-94f963a89db1",
      "name": "Notify Owner - Urgent Ticket (Mock)",
      "type": "n8n-nodes-base.code",
      "typeVersion": 2,
      "position": [
        2256,
        496
      ]
    },
    {
      "parameters": {
        "jsCode": "const reply = `We understand your concern. Our support team will contact you within 30 minutes.\\n\\nTicket ID: ${$input.all()[0].json.ticketId}\\n\\nहम आपकी चिंता समझते हैं। हमारी टीम 30 मिनट में संपर्क करेगी।`;\nconsole.log(\"[DEMO] Sent reply:\", reply);\nreturn [{ json: { status: \"success\", reply: reply } }];"
      },
      "id": "bfccc738-2972-4825-a439-b761c5f6d596",
      "name": "Reply - Human Handover (Mock)",
      "type": "n8n-nodes-base.code",
      "typeVersion": 2,
      "position": [
        2480,
        496
      ]
    },
    {
      "parameters": {
        "assignments": {
          "assignments": [
            {
              "id": "1",
              "name": "answer",
              "value": "हमारी shop 10 AM से 9 PM तक खुली रहती है। 😊\n\nआज आ सकते हो!",
              "type": "string"
            }
          ]
        },
        "includeOtherFields": true,
        "options": {}
      },
      "id": "49a1a502-b663-47b4-b5cd-51f895b1d000",
      "name": "Get FAQ from Database (Mock)",
      "type": "n8n-nodes-base.set",
      "typeVersion": 3.4,
      "position": [
        2032,
        688
      ]
    },
    {
      "parameters": {
        "jsCode": "const reply = $input.all()[0].json.answer;\nconsole.log(\"[DEMO] Sent FAQ reply:\", reply);\nreturn [{ json: { status: \"success\", reply: reply } }];"
      },
      "id": "69123d84-255e-4558-bb46-28e866082524",
      "name": "Reply with FAQ (Mock)",
      "type": "n8n-nodes-base.code",
      "typeVersion": 2,
      "position": [
        2256,
        688
      ]
    },
    {
      "parameters": {
        "assignments": {
          "assignments": [
            {
              "id": "1",
              "name": "output",
              "value": "धन्यवाद! 😊 हम आपकी मदद के लिए यहाँ हैं। कुछ और जानना चाहते हैं?",
              "type": "string"
            }
          ]
        },
        "includeOtherFields": true,
        "options": {}
      },
      "id": "765534c4-dad9-4db4-8885-7c339a055a10",
      "name": "AI Smart Reply (Mock)",
      "type": "n8n-nodes-base.set",
      "typeVersion": 3.4,
      "position": [
        2256,
        880
      ]
    },
    {
      "parameters": {
        "jsCode": "const reply = $input.all()[0].json.output;\nconsole.log(\"[DEMO] Sent AI reply:\", reply);\nreturn [{ json: { status: \"success\", reply: reply } }];"
      },
      "id": "cb60bb0e-19be-4fe4-b676-7e39bb0ff6f8",
      "name": "Send AI Reply (Mock)",
      "type": "n8n-nodes-base.code",
      "typeVersion": 2,
      "position": [
        2480,
        880
      ]
    },
    {
      "parameters": {
        "jsCode": "const msg = `📊 DAILY REPORT - ${$input.all()[0].json.reportDate}\n\n📨 Total Messages: ${$input.all()[0].json.totalMessages}\n🔥 Hot Leads: ${$input.all()[0].json.hotLeads}\n⚠️ Pending Tickets: ${$input.all()[0].json.pendingTickets}\n\nKeep up the great work! 💪`;\nconsole.log(\"[DEMO] Telegram report:\", msg);\nreturn $input.all();"
      },
      "id": "b7d3525c-4ec3-4b5a-b2fd-ae1381bf8e3c",
      "name": "Send Daily Report (Mock)",
      "type": "n8n-nodes-base.code",
      "typeVersion": 2,
      "position": [
        1136,
        1488
      ]
    },
    {
      "parameters": {
        "jsCode": "const subject = `Daily Report - ${$input.all()[0].json.reportDate}`;\nconst body = $input.all()[0].json.reportHtml;\nconsole.log(\"[DEMO] Email sent:\", subject);\nconsole.log(\"[DEMO] Email body:\", body);\nreturn [{ json: { emailSent: true, subject: subject } }];"
      },
      "id": "b08ce4be-389e-4771-8159-865a4e7debc7",
      "name": "Email Daily Report (Mock)",
      "type": "n8n-nodes-base.code",
      "typeVersion": 2,
      "position": [
        1360,
        1488
      ]
    }
  ],
  "pinData": {},
  "connections": {
    "WhatsApp Webhook": {
      "main": [
        [
          {
            "node": "Validate WhatsApp Payload",
            "type": "main",
            "index": 0
          }
        ]
      ]
    },
    "Parse WhatsApp Message": {
      "main": [
        [
          {
            "node": "Check Duplicate Message (Mock)",
            "type": "main",
            "index": 0
          }
        ]
      ]
    },
    "Merge All Channels": {
      "main": [
        [
          {
            "node": "Save Message to Database (Mock)",
            "type": "main",
            "index": 0
          }
        ]
      ]
    },
    "Instagram Webhook": {
      "main": [
        [
          {
            "node": "Validate Instagram Payload",
            "type": "main",
            "index": 0
          }
        ]
      ]
    },
    "Parse Instagram Message": {
      "main": [
        [
          {
            "node": "Check Duplicate Instagram (Mock)",
            "type": "main",
            "index": 0
          }
        ]
      ]
    },
    "Facebook Messenger Webhook": {
      "main": [
        [
          {
            "node": "Validate Facebook Payload",
            "type": "main",
            "index": 0
          }
        ]
      ]
    },
    "Check Message Intent": {
      "main": [
        [
          {
            "node": "Save Hot Lead (Mock)",
            "type": "main",
            "index": 0
          }
        ],
        [
          {
            "node": "Create Support Ticket (Mock)",
            "type": "main",
            "index": 0
          }
        ],
        [
          {
            "node": "Get FAQ from Database (Mock)",
            "type": "main",
            "index": 0
          }
        ],
        [
          {
            "node": "AI Smart Reply (Mock)",
            "type": "main",
            "index": 0
          }
        ]
      ]
    },
    "Daily Report Schedule": {
      "main": [
        [
          {
            "node": "Get Today Messages (Mock)",
            "type": "main",
            "index": 0
          },
          {
            "node": "Get Today Hot Leads (Mock)",
            "type": "main",
            "index": 0
          },
          {
            "node": "Get Today Tickets (Mock)",
            "type": "main",
            "index": 0
          }
        ]
      ]
    },
    "Merge Report Data": {
      "main": [
        [
          {
            "node": "Generate Daily Report",
            "type": "main",
            "index": 0
          }
        ]
      ]
    },
    "Generate Daily Report": {
      "main": [
        [
          {
            "node": "Send Daily Report (Mock)",
            "type": "main",
            "index": 0
          }
        ]
      ]
    },
    "Validate WhatsApp Payload": {
      "main": [
        [
          {
            "node": "Parse WhatsApp Message",
            "type": "main",
            "index": 0
          },
          {
            "node": "Respond Invalid Webhook",
            "type": "main",
            "index": 0
          }
        ]
      ]
    },
    "Filter New Messages": {
      "main": [
        [
          {
            "node": "Merge All Channels",
            "type": "main",
            "index": 0
          }
        ]
      ]
    },
    "Validate Instagram Payload": {
      "main": [
        [
          {
            "node": "Parse Instagram Message",
            "type": "main",
            "index": 0
          },
          {
            "node": "Respond Invalid Instagram",
            "type": "main",
            "index": 0
          }
        ]
      ]
    },
    "Filter New Instagram": {
      "main": [
        [
          {
            "node": "Merge All Channels",
            "type": "main",
            "index": 1
          }
        ]
      ]
    },
    "Validate Facebook Payload": {
      "main": [
        [
          {
            "node": "Parse Facebook Message",
            "type": "main",
            "index": 0
          },
          {
            "node": "Respond Invalid Facebook",
            "type": "main",
            "index": 0
          }
        ]
      ]
    },
    "Parse Facebook Message": {
      "main": [
        [
          {
            "node": "Check Duplicate Facebook (Mock)",
            "type": "main",
            "index": 0
          }
        ]
      ]
    },
    "Filter New Facebook": {
      "main": [
        [
          {
            "node": "Merge All Channels",
            "type": "main",
            "index": 2
          }
        ]
      ]
    },
    "Check Duplicate Message (Mock)": {
      "main": [
        [
          {
            "node": "Filter New Messages",
            "type": "main",
            "index": 0
          }
        ]
      ]
    },
    "Check Duplicate Instagram (Mock)": {
      "main": [
        [
          {
            "node": "Filter New Instagram",
            "type": "main",
            "index": 0
          }
        ]
      ]
    },
    "Check Duplicate Facebook (Mock)": {
      "main": [
        [
          {
            "node": "Filter New Facebook",
            "type": "main",
            "index": 0
          }
        ]
      ]
    },
    "Get Today Messages (Mock)": {
      "main": [
        [
          {
            "node": "Merge Report Data",
            "type": "main",
            "index": 0
          }
        ]
      ]
    },
    "Get Today Hot Leads (Mock)": {
      "main": [
        [
          {
            "node": "Merge Report Data",
            "type": "main",
            "index": 1
          }
        ]
      ]
    },
    "Save Message to Database (Mock)": {
      "main": [
        [
          {
            "node": "Check Message Intent",
            "type": "main",
            "index": 0
          }
        ]
      ]
    },
    "Save Hot Lead (Mock)": {
      "main": [
        [
          {
            "node": "Notify Owner - Hot Lead (Mock)",
            "type": "main",
            "index": 0
          }
        ]
      ]
    },
    "Notify Owner - Hot Lead (Mock)": {
      "main": [
        [
          {
            "node": "Reply to Hot Lead (Mock)",
            "type": "main",
            "index": 0
          }
        ]
      ]
    },
    "Reply to Hot Lead (Mock)": {
      "main": [
        [
          {
            "node": "Respond WhatsApp Webhook",
            "type": "main",
            "index": 0
          }
        ]
      ]
    },
    "Create Support Ticket (Mock)": {
      "main": [
        [
          {
            "node": "Notify Owner - Urgent Ticket (Mock)",
            "type": "main",
            "index": 0
          }
        ]
      ]
    },
    "Notify Owner - Urgent Ticket (Mock)": {
      "main": [
        [
          {
            "node": "Reply - Human Handover (Mock)",
            "type": "main",
            "index": 0
          }
        ]
      ]
    },
    "Reply - Human Handover (Mock)": {
      "main": [
        [
          {
            "node": "Respond Instagram Webhook",
            "type": "main",
            "index": 0
          }
        ]
      ]
    },
    "Get FAQ from Database (Mock)": {
      "main": [
        [
          {
            "node": "Reply with FAQ (Mock)",
            "type": "main",
            "index": 0
          }
        ]
      ]
    },
    "Reply with FAQ (Mock)": {
      "main": [
        [
          {
            "node": "Respond Facebook Webhook",
            "type": "main",
            "index": 0
          }
        ]
      ]
    },
    "AI Smart Reply (Mock)": {
      "main": [
        [
          {
            "node": "Send AI Reply (Mock)",
            "type": "main",
            "index": 0
          }
        ]
      ]
    },
    "Send AI Reply (Mock)": {
      "main": [
        [
          {
            "node": "Respond WhatsApp Webhook",
            "type": "main",
            "index": 0
          }
        ]
      ]
    },
    "Send Daily Report (Mock)": {
      "main": [
        [
          {
            "node": "Email Daily Report (Mock)",
            "type": "main",
            "index": 0
          }
        ]
      ]
    }
  },
  "active": true,
  "settings": {
    "executionOrder": "v1",
    "binaryMode": "separate"
  },
  "versionId": "313182fe-9716-4616-b54e-a302d5eac8fb",
  "meta": {
    "instanceId": "5dfb15166f68f3c5b11907e13647976925c6e86d4247f7b5834e2137cdec4cb5"
  },
  "id": "RjGPXYC9PTUjuhNL",
  "tags": []
};

module.exports = workflow;
