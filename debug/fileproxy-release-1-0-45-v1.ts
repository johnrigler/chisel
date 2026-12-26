preflight local=1.0.44 public=1.0.44 source=1ecc265d0a9188b557cd8c27b35b8367b6c030a2
private storage disjoint from configured and legacy roots; dedicated media token available
127.0.0.1 - - "POST /v1/mogwai-share HTTP/1.1" 202 -
127.0.0.1 - - "POST /v1/mogwai-share HTTP/1.1" 200 -
127.0.0.1 - - "POST /v1/mogwai-share HTTP/1.1" 200 -
127.0.0.1 - - "POST /v1/mogwai-share/status HTTP/1.1" 200 -
127.0.0.1 - - "POST /v1/mogwai-share HTTP/1.1" 403 -
127.0.0.1 - - "POST /v1/mogwai-share HTTP/1.1" 403 -
127.0.0.1 - - "POST /v1/mogwai-share HTTP/1.1" 403 -
127.0.0.1 - - "POST /v1/mogwai-share HTTP/1.1" 403 -
127.0.0.1 - - "POST /v1/mogwai-share/status HTTP/1.1" 403 -
{"stage": "disposable-signed-share-and-status", "verified": true, "ownerDevices": 2, "idempotent": true, "wrongScopeAndBodyRejected": true, "productionInboxWritten": false}
127.0.0.1 - - "GET /v1/mogwai-remote/webrtc/identity HTTP/1.1" 200 -
127.0.0.1 - - "POST /v1/mogwai-remote/webrtc/offer HTTP/1.1" 200 -
Verified disposable local HTTP signed signaling, DTLS/SCTP mutual MSIE, Litecoin proof and hostname.
127.0.0.1 - - "POST /v1/mogwai-remote/webrtc/offer HTTP/1.1" 503 -
Verified replay rejected across child restart and lease released.
{"schema": "mogwai-cue-ssh-integration-v1", "signed": true, "ssh": true, "channelOpen": true, "textAcknowledged": true, "replayRejected": true, "ownerEnrollmentChanged": false}
127.0.0.1 - - "GET /v1/mogwai-remote/webrtc/identity HTTP/1.1" 200 -
127.0.0.1 - - "POST /v1/mogwai-remote/webrtc/offer HTTP/1.1" 200 -
{"stage": "signed-heartbeat-over-one-data-channel", "frames": 3, "intervalSeconds": 3, "remoteValues": [435505, 450271, 298991], "serverGenerated": true, "ownerEnrollmentChanged": false}
127.0.0.1 - - "POST /v1/mogwai-remote/webrtc/offer HTTP/1.1" 503 -
Verified replay rejected across child restart and lease released.
127.0.0.1 - - "GET /v1/mogwai-remote/webrtc/identity HTTP/1.1" 200 -
127.0.0.1 - - "POST /v1/mogwai-remote/webrtc/offer HTTP/1.1" 200 -
{"stage": "continuous-heartbeat-ack-over-one-data-channel", "frames": 4, "intervalSeconds": 3, "remoteValues": [81585, 154424, 945312, 71077], "serverGenerated": true, "ownerEnrollmentChanged": false, "clientAcknowledgments": 4, "explicitCloseVerified": true}
127.0.0.1 - - "POST /v1/mogwai-remote/webrtc/offer HTTP/1.1" 503 -
Verified replay rejected across child restart and lease released.
result local=1.0.45 public=1.0.45 source=355ce0a6b37ccbf4388dcda9322b9ca31f1618a3
{"stage": "authenticated-share-and-media-routes-advertised", "version": "1.0.45"}
{"stage": "authenticated-share-and-media-routes-advertised", "version": "1.0.45"}
unauthenticated share admission rejected (403)
unauthenticated media routes rejected (403); no audio uploaded
{"stage": "cue-signed-ssh-gateway-denies-unsigned", "endpoint": "local"}
{"stage": "signed-signaling-gateway-verified", "endpoint": "local", "hostPinMatches": true, "unsignedRejected": true, "genericBearerRejected": true, "noStore": true, "browserConnected": false}
{"stage": "cue-signed-ssh-gateway-denies-unsigned", "endpoint": "public"}
{"stage": "signed-signaling-gateway-verified", "endpoint": "public", "hostPinMatches": true, "unsignedRejected": true, "genericBearerRejected": true, "noStore": true, "browserConnected": false}

CHISEL FILEPROXY ROLLOUT EXIT CODE=0
