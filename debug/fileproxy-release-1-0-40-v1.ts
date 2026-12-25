preflight local=1.0.39 public=1.0.39 source=a87f603e3b0a60fbe379bf48a38a141df608d394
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
result local=1.0.40 public=1.0.40 source=b84db5c83e28111c4fd0639431a2937dc21091ba
{"stage": "authenticated-share-and-media-routes-advertised", "version": "1.0.40"}
{"stage": "authenticated-share-and-media-routes-advertised", "version": "1.0.40"}
unauthenticated share admission rejected (403)
unauthenticated media routes rejected (403); no audio uploaded
{"stage": "signed-signaling-gateway-verified", "endpoint": "local", "hostPinMatches": true, "unsignedRejected": true, "genericBearerRejected": true, "noStore": true, "browserConnected": false}
{"stage": "signed-signaling-gateway-verified", "endpoint": "public", "hostPinMatches": true, "unsignedRejected": true, "genericBearerRejected": true, "noStore": true, "browserConnected": false}

CHISEL FILEPROXY ROLLOUT EXIT CODE=0
