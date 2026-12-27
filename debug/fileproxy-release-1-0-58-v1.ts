preflight local=1.0.57 public=1.0.57 source=68d63d22886ff85a9a12cd78256c8ab13c8cdf4c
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
{"stage": "signed-heartbeat-over-one-data-channel", "frames": 3, "intervalSeconds": 3, "remoteValues": [904230, 358142, 408242], "serverGenerated": true, "ownerEnrollmentChanged": false}
127.0.0.1 - - "POST /v1/mogwai-remote/webrtc/offer HTTP/1.1" 503 -
Verified replay rejected across child restart and lease released.
127.0.0.1 - - "POST /v1/mogwai-remote/webrtc/rendezvous HTTP/1.1" 403 -
127.0.0.1 - - "POST /v1/mogwai-remote/webrtc/rendezvous HTTP/1.1" 200 -
127.0.0.1 - - "POST /v1/mogwai-remote/webrtc/rendezvous HTTP/1.1" 200 -
127.0.0.1 - - "POST /v1/mogwai-remote/webrtc/rendezvous HTTP/1.1" 200 -
127.0.0.1 - - "POST /v1/mogwai-remote/webrtc/rendezvous HTTP/1.1" 200 -
127.0.0.1 - - "POST /v1/mogwai-remote/webrtc/rendezvous HTTP/1.1" 200 -
127.0.0.1 - - "POST /v1/mogwai-remote/webrtc/rendezvous HTTP/1.1" 403 -
127.0.0.1 - - "POST /v1/mogwai-remote/webrtc/rendezvous HTTP/1.1" 200 -
127.0.0.1 - - "POST /v1/mogwai-remote/webrtc/rendezvous HTTP/1.1" 200 -
127.0.0.1 - - "POST /v1/mogwai-remote/webrtc/rendezvous HTTP/1.1" 403 -
127.0.0.1 - - "POST /v1/mogwai-remote/webrtc/rendezvous HTTP/1.1" 200 -
127.0.0.1 - - "POST /v1/mogwai-remote/webrtc/rendezvous HTTP/1.1" 200 -
127.0.0.1 - - "POST /v1/mogwai-remote/webrtc/rendezvous HTTP/1.1" 403 -
127.0.0.1 - - "POST /v1/mogwai-remote/webrtc/rendezvous HTTP/1.1" 200 -
127.0.0.1 - - "POST /v1/mogwai-remote/webrtc/rendezvous HTTP/1.1" 200 -
127.0.0.1 - - "POST /v1/mogwai-remote/webrtc/rendezvous HTTP/1.1" 200 -
{"stage": "authenticated-fresh-join-preemption", "newPairCreated": true, "oldSignalCleared": true, "staleLeaveDenied": true, "otherDeviceConsentPreserved": true}
{"stage": "signed-peerjs-cloud-uuid-rendezvous-http", "verified": true, "twoOptIns": true, "bothIdsForwarded": true, "cloudAssignedUuidFormatAccepted": true, "duplicateAndReplayDenied": true, "publicIdsNotLogged": true, "ownerEnrollmentChanged": false}
127.0.0.1 - - "POST /v1/mogwai-remote/webrtc/rendezvous HTTP/1.1" 200 -
127.0.0.1 - - "POST /v1/mogwai-remote/webrtc/rendezvous HTTP/1.1" 200 -
127.0.0.1 - - "POST /v1/mogwai-remote/webrtc/rendezvous HTTP/1.1" 200 -
127.0.0.1 - - "POST /v1/mogwai-remote/webrtc/rendezvous HTTP/1.1" 200 -
127.0.0.1 - - "POST /v1/mogwai-remote/webrtc/rendezvous HTTP/1.1" 200 -
127.0.0.1 - - "POST /v1/mogwai-remote/webrtc/rendezvous HTTP/1.1" 200 -
127.0.0.1 - - "POST /v1/mogwai-remote/webrtc/rendezvous HTTP/1.1" 200 -
127.0.0.1 - - "POST /v1/mogwai-remote/webrtc/rendezvous HTTP/1.1" 403 -
{"stage": "two-device-rendezvous-direct-loopback", "verified": true, "bothPeerProofs": true, "bothRemoteFrames": [4, 4], "intervalSeconds": 3, "continuedAfterBrokerShutdown": true, "stopClosedPeer": true, "untrustedDenied": true, "replayDenied": true, "ownerEnrollmentChanged": false}
127.0.0.1 - - "GET /v1/mogwai-remote/webrtc/identity HTTP/1.1" 200 -
127.0.0.1 - - "POST /v1/mogwai-remote/webrtc/offer HTTP/1.1" 200 -
127.0.0.1 - - "POST /v1/mogwai-remote/webrtc/offer HTTP/1.1" 200 -
{"stage": "authenticated-direct-diagnostics-on-both-live-server-peers", "bothReportsStored": true, "rawFieldDenied": true, "privateModes": true, "serverHeartbeatContinued": true, "recordsPerDevice": 2, "ownerEnrollmentChanged": false}
127.0.0.1 - - "POST /v1/mogwai-remote/webrtc/offer HTTP/1.1" 429 -
127.0.0.1 - - "POST /v1/mogwai-remote/webrtc/offer HTTP/1.1" 429 -
127.0.0.1 - - "POST /v1/mogwai-remote/webrtc/offer HTTP/1.1" 503 -
127.0.0.1 - - "POST /v1/mogwai-remote/webrtc/offer HTTP/1.1" 200 -
{"stage": "diagnostic-live-peers-with-suspended-ack-resume", "gracePreservedConnection": true, "outstandingReadingsCappedAtFour": true, "concurrent": true, "peerOneFrames": 5, "peerTwoFrames": 8, "thirdPeerAfterReleaseFrames": 2, "duplicateDeviceRejected": true, "thirdWhileFullRejected": true, "survivingPeerContinued": true, "replayRejected": true, "allLeasesReleased": true, "intervalSeconds": 3, "ownerEnrollmentChanged": false}
127.0.0.1 - - "GET /v1/mogwai-remote/webrtc/identity HTTP/1.1" 200 -
127.0.0.1 - - "POST /v1/mogwai-remote/webrtc/offer HTTP/1.1" 200 -
127.0.0.1 - - "POST /v1/mogwai-remote/webrtc/offer HTTP/1.1" 200 -
127.0.0.1 - - "POST /v1/mogwai-remote/webrtc/rendezvous HTTP/1.1" 200 -
127.0.0.1 - - "POST /v1/mogwai-remote/webrtc/rendezvous HTTP/1.1" 200 -
127.0.0.1 - - "POST /v1/mogwai-remote/webrtc/rendezvous HTTP/1.1" 403 -
127.0.0.1 - - "POST /v1/mogwai-remote/webrtc/rendezvous HTTP/1.1" 200 -
127.0.0.1 - - "POST /v1/mogwai-remote/webrtc/rendezvous HTTP/1.1" 200 -
127.0.0.1 - - "POST /v1/mogwai-remote/webrtc/rendezvous HTTP/1.1" 200 -
127.0.0.1 - - "POST /v1/mogwai-remote/webrtc/rendezvous HTTP/1.1" 200 -
{"stage": "peer-request-notices-on-two-authenticated-heartbeats", "verified": true, "recipientOnly": true, "staleLeaveDenied": true, "clearOnPair": true, "expiryClears": true, "diagnosticsStillActive": true, "randomFeedContinued": true, "ownerEnrollmentChanged": false}
127.0.0.1 - - "GET /v1/mogwai-remote/webrtc/identity HTTP/1.1" 200 -
127.0.0.1 - - "POST /v1/mogwai-remote/webrtc/offer HTTP/1.1" 200 -
127.0.0.1 - - "POST /v1/mogwai-remote/webrtc/offer HTTP/1.1" 200 -
127.0.0.1 - - "POST /v1/mogwai-remote/webrtc/offer HTTP/1.1" 429 -
127.0.0.1 - - "POST /v1/mogwai-remote/webrtc/offer HTTP/1.1" 403 -
{"stage": "shared-cue-real-http-two-independent-webrtc-peers", "goMirrored": true, "standbyMirrored": true, "goSeconds": 0.251, "disconnectReset": true, "survivingPeerContinued": true, "duplicateDeviceRejected": true, "unknownDeviceRejected": true, "allLeasesReleased": true, "ownerEnrollmentChanged": false}
127.0.0.1 - - "GET /v1/mogwai-remote/webrtc/identity HTTP/1.1" 200 -
127.0.0.1 - - "POST /v1/mogwai-remote/webrtc/offer HTTP/1.1" 200 -
127.0.0.1 - - "POST /v1/mogwai-remote/webrtc/offer HTTP/1.1" 200 -
127.0.0.1 - - "POST /v1/mogwai-remote/webrtc/offer HTTP/1.1" 429 -
127.0.0.1 - - "POST /v1/mogwai-remote/webrtc/offer HTTP/1.1" 403 -
{"stage": "layout-real-http-two-independent-webrtc-peers", "fullScreenMirrored": true, "normalViewMirrored": true, "layoutSeconds": 0.206, "goMirrored": true, "standbyMirrored": true, "goSeconds": 0.251, "disconnectReset": true, "survivingPeerContinued": true, "duplicateDeviceRejected": true, "unknownDeviceRejected": true, "allLeasesReleased": true, "ownerEnrollmentChanged": false}
127.0.0.1 - - "GET /v1/mogwai-remote/webrtc/identity HTTP/1.1" 200 -
127.0.0.1 - - "POST /v1/mogwai-remote/webrtc/offer HTTP/1.1" 200 -
127.0.0.1 - - "POST /v1/mogwai-remote/webrtc/offer HTTP/1.1" 200 -
127.0.0.1 - - "POST /v1/mogwai-remote/webrtc/offer HTTP/1.1" 429 -
127.0.0.1 - - "POST /v1/mogwai-remote/webrtc/offer HTTP/1.1" 403 -
{"stage": "voice-free-video-selection-real-http-two-independent-webrtc-peers", "videoIdOnlyToHost": true, "videoLoadedConfirmed": true, "videoIdClearedOnAck": true, "videoRoundTripSeconds": 0.503, "initialPlayingReflected": true, "pauseCommandNotOptimistic": true, "playCommandNotOptimistic": true, "nativePlayerStateReflected": true, "playbackSeconds": 0.251, "fullScreenMirrored": true, "normalViewMirrored": true, "layoutSeconds": 0.206, "goMirrored": true, "standbyMirrored": true, "goSeconds": 0.252, "disconnectReset": true, "survivingPeerContinued": true, "duplicateDeviceRejected": true, "unknownDeviceRejected": true, "allLeasesReleased": true, "ownerEnrollmentChanged": false}
result local=1.0.58 public=1.0.58 source=f770ccf6d340d7611655642df7b50d166f220ece
{"stage": "authenticated-share-and-media-routes-advertised", "version": "1.0.58"}
{"stage": "authenticated-share-and-media-routes-advertised", "version": "1.0.58"}
unauthenticated share admission rejected (403)
unauthenticated media routes rejected (403); no audio uploaded
{"stage": "cue-signed-ssh-gateway-denies-unsigned", "endpoint": "local"}
{"stage": "signed-signaling-gateway-verified", "endpoint": "local", "hostPinMatches": true, "unsignedRejected": true, "genericBearerRejected": true, "noStore": true, "browserConnected": false}
{"stage": "cue-signed-ssh-gateway-denies-unsigned", "endpoint": "public"}
{"stage": "signed-signaling-gateway-verified", "endpoint": "public", "hostPinMatches": true, "unsignedRejected": true, "genericBearerRejected": true, "noStore": true, "browserConnected": false}

CHISEL FILEPROXY ROLLOUT EXIT CODE=0
