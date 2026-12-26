preflight local=1.0.47 public=1.0.47 source=1a63056342bd5acfdba88549c7bf0493194bf204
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
{"stage": "signed-heartbeat-over-one-data-channel", "frames": 3, "intervalSeconds": 3, "remoteValues": [994332, 368826, 487619], "serverGenerated": true, "ownerEnrollmentChanged": false}
127.0.0.1 - - "POST /v1/mogwai-remote/webrtc/offer HTTP/1.1" 503 -
Verified replay rejected across child restart and lease released.
127.0.0.1 - - "GET /v1/mogwai-remote/webrtc/identity HTTP/1.1" 200 -
127.0.0.1 - - "POST /v1/mogwai-remote/webrtc/offer HTTP/1.1" 200 -
{"stage": "continuous-heartbeat-ack-over-one-data-channel", "frames": 4, "intervalSeconds": 3, "remoteValues": [865884, 468465, 77500, 409180], "serverGenerated": true, "ownerEnrollmentChanged": false, "clientAcknowledgments": 4, "explicitCloseVerified": true}
127.0.0.1 - - "POST /v1/mogwai-remote/webrtc/offer HTTP/1.1" 503 -
Verified replay rejected across child restart and lease released.
127.0.0.1 - - "GET /v1/mogwai-remote/webrtc/identity HTTP/1.1" 200 -
127.0.0.1 - - "POST /v1/mogwai-remote/webrtc/offer HTTP/1.1" 200 -
127.0.0.1 - - "POST /v1/mogwai-remote/webrtc/offer HTTP/1.1" 200 -
127.0.0.1 - - "POST /v1/mogwai-remote/webrtc/offer HTTP/1.1" 429 -
127.0.0.1 - - "POST /v1/mogwai-remote/webrtc/offer HTTP/1.1" 429 -
127.0.0.1 - - "POST /v1/mogwai-remote/webrtc/offer HTTP/1.1" 503 -
127.0.0.1 - - "POST /v1/mogwai-remote/webrtc/offer HTTP/1.1" 200 -
{"stage": "two-independent-authenticated-live-peers", "concurrent": true, "peerOneFrames": 3, "peerTwoFrames": 6, "thirdPeerAfterReleaseFrames": 2, "duplicateDeviceRejected": true, "thirdWhileFullRejected": true, "survivingPeerContinued": true, "replayRejected": true, "allLeasesReleased": true, "intervalSeconds": 3, "ownerEnrollmentChanged": false}
127.0.0.1 - - "GET /v1/mogwai-remote/webrtc/identity HTTP/1.1" 200 -
127.0.0.1 - - "POST /v1/mogwai-remote/webrtc/offer HTTP/1.1" 200 -
127.0.0.1 - - "POST /v1/mogwai-remote/webrtc/offer HTTP/1.1" 200 -
127.0.0.1 - - "POST /v1/mogwai-remote/webrtc/offer HTTP/1.1" 429 -
127.0.0.1 - - "POST /v1/mogwai-remote/webrtc/offer HTTP/1.1" 429 -
127.0.0.1 - - "POST /v1/mogwai-remote/webrtc/offer HTTP/1.1" 503 -
127.0.0.1 - - "POST /v1/mogwai-remote/webrtc/offer HTTP/1.1" 200 -
{"stage": "two-independent-live-peers-with-suspended-ack-resume", "gracePreservedConnection": true, "outstandingReadingsCappedAtFour": true, "concurrent": true, "peerOneFrames": 5, "peerTwoFrames": 8, "thirdPeerAfterReleaseFrames": 2, "duplicateDeviceRejected": true, "thirdWhileFullRejected": true, "survivingPeerContinued": true, "replayRejected": true, "allLeasesReleased": true, "intervalSeconds": 3, "ownerEnrollmentChanged": false}
127.0.0.1 - - "POST /v1/mogwai-remote/webrtc/rendezvous HTTP/1.1" 403 -
127.0.0.1 - - "POST /v1/mogwai-remote/webrtc/rendezvous HTTP/1.1" 200 -
127.0.0.1 - - "POST /v1/mogwai-remote/webrtc/rendezvous HTTP/1.1" 200 -
127.0.0.1 - - "POST /v1/mogwai-remote/webrtc/rendezvous HTTP/1.1" 200 -
127.0.0.1 - - "POST /v1/mogwai-remote/webrtc/rendezvous HTTP/1.1" 200 -
127.0.0.1 - - "POST /v1/mogwai-remote/webrtc/rendezvous HTTP/1.1" 200 -
127.0.0.1 - - "POST /v1/mogwai-remote/webrtc/rendezvous HTTP/1.1" 200 -
127.0.0.1 - - "POST /v1/mogwai-remote/webrtc/rendezvous HTTP/1.1" 200 -
127.0.0.1 - - "POST /v1/mogwai-remote/webrtc/rendezvous HTTP/1.1" 403 -
{"stage": "two-device-rendezvous-direct-loopback", "verified": true, "bothPeerProofs": true, "bothRemoteFrames": [4, 4], "intervalSeconds": 3, "continuedAfterBrokerShutdown": true, "stopClosedPeer": true, "untrustedDenied": true, "replayDenied": true, "ownerEnrollmentChanged": false}
result local=1.0.48 public=1.0.48 source=3b1dd8c9eaed67ccc0d5735881f66bab86710289
{"stage": "authenticated-share-and-media-routes-advertised", "version": "1.0.48"}
{"stage": "authenticated-share-and-media-routes-advertised", "version": "1.0.48"}
unauthenticated share admission rejected (403)
unauthenticated media routes rejected (403); no audio uploaded
{"stage": "cue-signed-ssh-gateway-denies-unsigned", "endpoint": "local"}
{"stage": "signed-signaling-gateway-verified", "endpoint": "local", "hostPinMatches": true, "unsignedRejected": true, "genericBearerRejected": true, "noStore": true, "browserConnected": false}
{"stage": "cue-signed-ssh-gateway-denies-unsigned", "endpoint": "public"}
{"stage": "signed-signaling-gateway-verified", "endpoint": "public", "hostPinMatches": true, "unsignedRejected": true, "genericBearerRejected": true, "noStore": true, "browserConnected": false}

CHISEL FILEPROXY ROLLOUT EXIT CODE=0
