Script started on 2026-12-10 23:13:20+00:00 [TERM="xterm-256color" TTY="/dev/pts/8" COLUMNS="100" LINES="50"]
bash: mogwai/scripts/libTools.sh: No such file or directory
[?2004hjohn@rigler:~/mnt/chisel/debug$ cd ..
[?2004l[?2004hjohn@rigler:~/mnt/chisel$ [7mnpx --yes --package=node@24 -c \[27m
[7m  'python3 ~/mnt/chisel/tools/relocate_js.py --apply'[27m[Anpx --yes --package=node@24 -c \
[1P  'python3 ~/mnt/chisel/tools/relocate_js.py --apply[K[K[K^C[?2004l[?2004h[?2004l
[?2004hjohn@rigler:~/mnt/chisel$ git pull
[?2004lremote: Enumerating objects: 17, done.[K
remote: Counting objects:   5% (1/17)[Kremote: Counting objects:  11% (2/17)[Kremote: Counting objects:  17% (3/17)[Kremote: Counting objects:  23% (4/17)[Kremote: Counting objects:  29% (5/17)[Kremote: Counting objects:  35% (6/17)[Kremote: Counting objects:  41% (7/17)[Kremote: Counting objects:  47% (8/17)[Kremote: Counting objects:  52% (9/17)[Kremote: Counting objects:  58% (10/17)[Kremote: Counting objects:  64% (11/17)[Kremote: Counting objects:  70% (12/17)[Kremote: Counting objects:  76% (13/17)[Kremote: Counting objects:  82% (14/17)[Kremote: Counting objects:  88% (15/17)[Kremote: Counting objects:  94% (16/17)[Kremote: Counting objects: 100% (17/17)[Kremote: Counting objects: 100% (17/17), done.[K
remote: Compressing objects:   9% (1/11)[Kremote: Compressing objects:  18% (2/11)[Kremote: Compressing objects:  27% (3/11)[Kremote: Compressing objects:  36% (4/11)[Kremote: Compressing objects:  45% (5/11)[Kremote: Compressing objects:  54% (6/11)[Kremote: Compressing objects:  63% (7/11)[Kremote: Compressing objects:  72% (8/11)[Kremote: Compressing objects:  81% (9/11)[Kremote: Compressing objects:  90% (10/11)[Kremote: Compressing objects: 100% (11/11)[Kremote: Compressing objects: 100% (11/11), done.[K
remote: Total 11 (delta 7), reused 0 (delta 0), pack-reused 0 (from 0)[K
Unpacking objects:   9% (1/11)Unpacking objects:  18% (2/11)Unpacking objects:  27% (3/11)Unpacking objects:  36% (4/11)Unpacking objects:  45% (5/11)Unpacking objects:  54% (6/11)Unpacking objects:  63% (7/11)Unpacking objects:  72% (8/11)Unpacking objects:  81% (9/11)Unpacking objects:  90% (10/11)Unpacking objects: 100% (11/11)Unpacking objects: 100% (11/11), 2.25 KiB | 177.00 KiB/s, done.
From github.com:johnrigler/chisel
   82abfed..3052e7e  js-layout  -> origin/js-layout
Updating 82abfed..3052e7e
Fast-forward
 scan.html                  | 31 [32m++++++++++++[m[31m-------------------[m
 tests/diagnostics.test.mjs | 19 [32m++++++++++++[m[31m-------[m
 tools/relocate_js.py       | 35 [32m++++++++++++++++++++++++++++++++++[m[31m-[m
 3 files changed, 58 insertions(+), 27 deletions(-)
[?2004hjohn@rigler:~/mnt/chisel$ [7mnpx --yes --package=node@24 -c \[27m
[7m  'python3 ~/mnt/chisel/tools/relocate_js.py --apply'[27m[Anpx --yes --package=node@24 -c \
  'python3 ~/mnt/chisel/tools/relocate_js.py --apply'
[?2004lCommand 'npx' not found, but can be installed with:
sudo apt install npm
[?2004hjohn@rigler:~/mnt/chisel$ sudo apt install npm
[?2004lReading package lists... 0%Reading package lists... 100%                              Building dependency tree... 0%Building dependency tree... 0%Building dependency tree... 50%Building dependency tree... 50%                                Reading state information... 0%Reading state information... 0%                                Installing:
[32m  npm
[0m
Installing dependencies:
[32m  build-essential                             node-find-up
  cpp                                         node-flat-cache
  cpp-14                                      node-flatted
  cpp-14-x86-64-linux-gnu                     node-for-in
  cpp-x86-64-linux-gnu                        node-for-own
  dpkg-dev                                    node-foreground-child
  eslint                                      node-fs-readdir-recursive
  fakeroot                                    node-fs-write-stream-atomic
  g++                                         node-fs.realpath
  g++-14                                      node-function-bind
  g++-14-x86-64-linux-gnu                     node-functional-red-black-tree
  g++-x86-64-linux-gnu                        node-gauge
  gcc                                         node-get-caller-file
  gcc-14                                      node-get-stream
  gcc-14-x86-64-linux-gnu                     node-get-value
  gcc-x86-64-linux-gnu                        node-glob
  gyp                                         node-glob-parent
  handlebars                                  node-globals
  javascript-common                           node-globby
  libabsl20230802                             node-got
  libalgorithm-diff-perl                      node-graceful-fs
  libalgorithm-diff-xs-perl                   node-growl
  libalgorithm-merge-perl                     node-gyp
  libasan8                                    node-has-flag
  libauthen-sasl-perl                         node-has-unicode
  libcc1-0                                    node-has-value
  libclone-perl                               node-has-values
  libdata-dump-perl                           node-hosted-git-info
  libdpkg-perl                                node-http-proxy-agent
  libdrm-amdgpu1                              node-https-proxy-agent
  libdrm-intel1                               node-iconv-lite
  libdrm-nouveau2                             node-icss-utils
  libdrm-radeon1                              node-ieee754
  libegl-mesa0                                node-iferr
  libegl1                                     node-ignore
  libencode-locale-perl                       node-imurmurhash
  libfakeroot                                 node-indent-string
  libfile-basedir-perl                        node-inflight
  libfile-desktopentry-perl                   node-inherits
  libfile-fcntllock-perl                      node-ini
  libfile-listing-perl                        node-interpret
  libfile-mimeinfo-perl                       node-ip
  libfont-afm-perl                            node-ip-regex
  libgbm1                                     node-is-arrayish
  libgcc-14-dev                               node-is-binary-path
  libgdk-pixbuf-2.0-0                         node-is-buffer
  libgdk-pixbuf2.0-bin                        node-is-descriptor
  libgdk-pixbuf2.0-common                     node-is-extendable
  libgl1                                      node-is-extglob
  libgl1-amber-dri                            node-is-glob
  libgl1-mesa-dri                             node-is-number
  libglapi-mesa                               node-is-path-cwd
  libgles2                                    node-is-path-inside
  libglvnd0                                   node-is-plain-obj
  libglx-mesa0                                node-is-plain-object
  libglx0                                     node-is-primitive
  libhtml-form-perl                           node-is-stream
  libhtml-format-perl                         node-is-typedarray
  libhtml-parser-perl                         node-is-windows
  libhtml-tagset-perl                         node-isarray
  libhtml-tree-perl                           node-isexe
  libhttp-cookies-perl                        node-isobject
  libhttp-daemon-perl                         node-istanbul
  libhttp-date-perl                           node-jest-debbundle
  libhttp-message-perl                        node-jest-worker
  libhttp-negotiate-perl                      node-js-tokens
  libhwasan0                                  node-js-yaml
  libice6                                     node-jsesc
  libio-html-perl                             node-json-buffer
  libio-socket-ssl-perl                       node-json-parse-better-errors
  libio-stringy-perl                          node-json-schema
  libipc-system-simple-perl                   node-json-schema-traverse
  libisl23                                    node-json-stable-stringify
  libitm1                                     node-json5
  libjs-async                                 node-jsonify
  libjs-events                                node-jsonparse
  libjs-inherits                              node-kind-of
  libjs-is-typedarray                         node-lcov-parse
  libjs-prettify                              node-levn
  libjs-regenerate                            node-loader-runner
  libjs-source-map                            node-locate-path
  libjs-sprintf-js                            node-lodash
  libjs-typedarray-to-buffer                  node-lodash-packages
  libjs-util                                  node-log-driver
  libllvm19                                   node-lowercase-keys
  liblsan0                                    node-lru-cache
  liblwp-mediatypes-perl                      node-make-dir
  liblwp-protocol-https-perl                  node-map-visit
  libmailtools-perl                           node-memfs
  libmpc3                                     node-memory-fs
  libnet-dbus-perl                            node-merge-stream
  libnet-http-perl                            node-micromatch
  libnet-smtp-ssl-perl                        node-mime
  libnet-ssleay-perl                          node-mime-types
  libnode-dev                                 node-mimic-fn
  libnotify-bin                               node-mimic-response
  libnotify4                                  node-minimatch
  libpciaccess0                               node-minimist
  libquadmath0                                node-minipass
  libre2-11                                   node-mixin-deep
  libsm6                                      node-mkdirp
  libssl-dev                                  node-move-concurrently
  libstdc++-14-dev                            node-ms
  libtie-ixhash-perl                          node-mute-stream
  libtimedate-perl                            node-n3
  libtry-tiny-perl                            node-negotiator
  libtsan2                                    node-neo-async
  libubsan1                                   node-nopt
  liburi-perl                                 node-normalize-package-data
  libuv1-dev                                  node-normalize-path
  libvulkan1                                  node-npm-bundled
  libwayland-client0                          node-npm-package-arg
  libwayland-server0                          node-npm-run-path
  libwww-perl                                 node-npmlog
  libwww-robotrules-perl                      node-object-assign
  libx11-protocol-perl                        node-object-inspect
  libx11-xcb1                                 node-object-visit
  libxaw7                                     node-once
  libxcb-dri2-0                               node-opener
  libxcb-dri3-0                               node-optimist
  libxcb-glx0                                 node-optionator
  libxcb-present0                             node-osenv
  libxcb-randr0                               node-p-cancelable
  libxcb-shape0                               node-p-limit
  libxcb-shm0                                 node-p-locate
  libxcb-sync1                                node-p-map
  libxcb-xfixes0                              node-parse-json
  libxcomposite1                              node-pascalcase
  libxcursor1                                 node-path-dirname
  libxfixes3                                  node-path-exists
  libxft2                                     node-path-is-absolute
  libxi6                                      node-path-is-inside
  libxinerama1                                node-path-type
  libxkbfile1                                 node-picocolors
  libxml-parser-perl                          node-pify
  libxml-twig-perl                            node-pkg-dir
  libxml-xpathengine-perl                     node-postcss
  libxmu6                                     node-postcss-modules-extract-imports
  libxrandr2                                  node-postcss-modules-values
  libxrender1                                 node-postcss-value-parser
  libxshmfence1                               node-prelude-ls
  libxt6t64                                   node-process-nextick-args
  libxtst6                                    node-progress
  libxv1                                      node-promise-inflight
  libxxf86dga1                                node-promise-retry
  libxxf86vm1                                 node-promzard
  lto-disabled-list                           node-prr
  luit                                        node-punycode
  mesa-libgallium                             node-quick-lru
  mesa-vulkan-drivers                         node-randombytes
  node-abbrev                                 node-re2
  node-agent-base                             node-read
  node-ajv                                    node-read-package-json
  node-ajv-keywords                           node-read-pkg
  node-ampproject-remapping                   node-readable-stream
  node-ansi-escapes                           node-readdirp
  node-ansi-regex                             node-rechoir
  node-ansi-styles                            node-regenerate
  node-anymatch                               node-regenerate-unicode-properties
  node-aproba                                 node-regenerator-runtime
  node-archy                                  node-regenerator-transform
  node-are-we-there-yet                       node-regexpp
  node-argparse                               node-regexpu-core
  node-arrify                                 node-regjsgen
  node-assert                                 node-regjsparser
  node-async                                  node-repeat-string
  node-async-each                             node-require-directory
  node-auto-bind                              node-require-from-string
  node-babel-helper-define-polyfill-provider  node-resolve
  node-babel-plugin-add-module-exports        node-resolve-cwd
  node-babel-plugin-lodash                    node-resolve-from
  node-babel-plugin-polyfill-corejs2          node-restore-cursor
  node-babel-plugin-polyfill-corejs3          node-resumer
  node-babel-plugin-polyfill-regenerator      node-retry
  node-babel7                                 node-rimraf
  node-babel7-runtime                         node-run-queue
  node-balanced-match                         node-safe-buffer
  node-base                                   node-schema-utils
  node-base64-js                              node-sellside-emitter
  node-binary-extensions                      node-semver
  node-brace-expansion                        node-serialize-javascript
  node-braces                                 node-set-blocking
  node-browserslist                           node-set-immediate-shim
  node-builtins                               node-set-value
  node-cacache                                node-shebang-command
  node-cache-base                             node-shebang-regex
  node-camelcase                              node-shell-quote
  node-caniuse-lite                           node-signal-exit
  node-chalk                                  node-slash
  node-chokidar                               node-slice-ansi
  node-chownr                                 node-source-list-map
  node-chrome-trace-event                     node-source-map
  node-ci-info                                node-source-map-support
  node-cli-boxes                              node-spdx-correct
  node-cli-cursor                             node-spdx-exceptions
  node-cli-table                              node-spdx-expression-parse
  node-cli-truncate                           node-spdx-license-ids
  node-cliui                                  node-sprintf-js
  node-clone                                  node-ssri
  node-clone-deep                             node-stack-utils
  node-collection-visit                       node-string-decoder
  node-color-convert                          node-string-width
  node-color-name                             node-strip-ansi
  node-colors                                 node-strip-bom
  node-columnify                              node-strip-eof
  node-commander                              node-strip-json-comments
  node-commondir                              node-supports-color
  node-concat-stream                          node-tap
  node-console-control-strings                node-tap-mocha-reporter
  node-convert-source-map                     node-tap-parser
  node-copy-concurrently                      node-tapable
  node-core-js                                node-tape
  node-core-js-compat                         node-tar
  node-core-js-pure                           node-terser
  node-core-util-is                           node-text-table
  node-coveralls                              node-through
  node-css-loader                             node-time-stamp
  node-css-selector-tokenizer                 node-to-fast-properties
  node-data-uri-to-buffer                     node-to-regex-range
  node-debbundle-es-to-primitive              node-tslib
  node-debug                                  node-type-check
  node-decamelize                             node-typedarray
  node-decompress-response                    node-typedarray-to-buffer
  node-deep-equal                             node-unicode-canonical-property-names-ecmascript
  node-deep-is                                node-unicode-match-property-ecmascript
  node-defaults                               node-unicode-match-property-value-ecmascript
  node-define-properties                      node-unicode-property-aliases-ecmascript
  node-define-property                        node-union-value
  node-defined                                node-unique-filename
  node-del                                    node-unset-value
  node-delegates                              node-uri-js
  node-depd                                   node-util
  node-diff                                   node-util-deprecate
  node-doctrine                               node-uuid
  node-electron-to-chromium                   node-v8-compile-cache
  node-encoding                               node-v8flags
  node-enhanced-resolve                       node-validate-npm-package-license
  node-envinfo                                node-validate-npm-package-name
  node-err-code                               node-watchpack
  node-errno                                  node-wcwidth.js
  node-error-ex                               node-webassemblyjs
  node-es-abstract                            node-webpack-sources
  node-es-module-lexer                        node-which
  node-es6-error                              node-wide-align
  node-escape-string-regexp                   node-widest-line
  node-escodegen                              node-wordwrap
  node-eslint-scope                           node-wrap-ansi
  node-eslint-utils                           node-wrappy
  node-eslint-visitor-keys                    node-write
  node-espree                                 node-write-file-atomic
  node-esprima                                node-ws
  node-esquery                                node-y18n
  node-esrecurse                              node-yallist
  node-estraverse                             node-yaml
  node-esutils                                node-yargs
  node-events                                 node-yargs-parser
  node-execa                                  perl-openssl-defaults
  node-fancy-log                              terser
  node-fast-deep-equal                        webpack
  node-fast-levenshtein                       x11-common
  node-fetch                                  x11-utils
  node-file-entry-cache                       x11-xserver-utils
  node-fill-range                             xdg-utils
  node-find-cache-dir                         zutty
[0m
Suggested packages:
  cpp-doc            gdb                         libuv1-doc
  gcc-14-locales     gcc-doc                     libauthen-ntlm-perl
  cpp-14-doc         gcc-14-multilib             libunicode-map8-perl
  debian-keyring     gdb-x86-64-linux-gnu        libunicode-string-perl
  node-babel-eslint  libdigest-hmac-perl         xml-twig-tools
  node-esprima-fb    libgssapi-perl              node-babel-plugin-polyfill-es-shims
  node-inquirer      bzr                         node-babel7-debug
  g++-multilib       libio-compress-brotli-perl  livescript
  g++-14-multilib    libjs-angularjs             chai
  gcc-14-doc         libcrypt-ssleay-perl        node-jest-diff
  gcc-multilib       notification-daemon         debhelper
  autoconf           libssl-doc                  mesa-utils
  automake           libstdc++-14-doc            nickle
  libtool            libsub-name-perl            cairo-5c
  flex               libbusiness-isbn-perl       xorg-docs-core
  bison              libregexp-ipv6-perl

Summary:
  Upgrading: 0, Installing: 529, Removing: 0, Not Upgrading: 2
  Download size: 145 MB
  Space needed: 627 MB / 2669 MB available

Continue? [Y/n] 
[33m0% [Working][0m            Get:1 http://old-releases.ubuntu.com/ubuntu oracular/main amd64 libisl23 amd64 0.27-1 [685 kB]
[33m0% [1 libisl23 0 B/685 kB 0%][0m[33m                             0% [Working][0m            Get:2 http://old-releases.ubuntu.com/ubuntu oracular/main amd64 libmpc3 amd64 1.3.1-1build2 [55.3 kB]
[33m0% [2 libmpc3 11.3 kB/55.3 kB 20%][0m[33m                                  0% [Waiting for headers][0m                        Get:3 http://old-releases.ubuntu.com/ubuntu oracular/main amd64 cpp-14-x86-64-linux-gnu amd64 14.2.0-4ubuntu2 [11.9 MB]
[33m0% [3 cpp-14-x86-64-linux-gnu 11.3 kB/11.9 MB 0%][0m[33m5% [3 cpp-14-x86-64-linux-gnu 8859 kB/11.9 MB 75%][0m[33m                                                  7% [Waiting for headers][0m                        Get:4 http://old-releases.ubuntu.com/ubuntu oracular/main amd64 cpp-14 amd64 14.2.0-4ubuntu2 [1026 B]
[33m7% [4 cpp-14 1026 B/1026 B 100%][0m[33m                                7% [Working][0m            Get:5 http://old-releases.ubuntu.com/ubuntu oracular/main amd64 cpp-x86-64-linux-gnu amd64 4:14.1.0-2ubuntu1 [5452 B]
[33m7% [5 cpp-x86-64-linux-gnu 5452 B/5452 B 100%][0m[33m                                              7% [Working][0m            Get:6 http://old-releases.ubuntu.com/ubuntu oracular/main amd64 cpp amd64 4:14.1.0-2ubuntu1 [22.4 kB]
[33m7% [6 cpp 22.4 kB/22.4 kB 100%][0m[33m                               7% [Working][0m            Get:7 http://old-releases.ubuntu.com/ubuntu oracular/main amd64 libcc1-0 amd64 14.2.0-4ubuntu2 [47.6 kB]
[33m7% [7 libcc1-0 11.1 kB/47.6 kB 23%][0m[33m                                   7% [Working][0m            Get:8 http://old-releases.ubuntu.com/ubuntu oracular/main amd64 libitm1 amd64 14.2.0-4ubuntu2 [29.3 kB]
[33m7% [8 libitm1 28.8 kB/29.3 kB 98%][0m[33m                                  7% [Working][0m            Get:9 http://old-releases.ubuntu.com/ubuntu oracular/main amd64 libasan8 amd64 14.2.0-4ubuntu2 [2997 kB]
[33m7% [9 libasan8 64.7 kB/2997 kB 2%][0m[33m                                  9% [Waiting for headers][0m                        Get:10 http://old-releases.ubuntu.com/ubuntu oracular/main amd64 liblsan0 amd64 14.2.0-4ubuntu2 [1316 kB]
[33m9% [10 liblsan0 65.9 kB/1316 kB 5%][0m[33m                                   10% [Waiting for headers][0m                         Get:11 http://old-releases.ubuntu.com/ubuntu oracular/main amd64 libtsan2 amd64 14.2.0-4ubuntu2 [2733 kB]
[33m10% [11 libtsan2 60.1 kB/2733 kB 2%][0m[33m                                    11% [Waiting for headers][0m                         Get:12 http://old-releases.ubuntu.com/ubuntu oracular/main amd64 libubsan1 amd64 14.2.0-4ubuntu2 [1178 kB]
[33m11% [12 libubsan1 30.5 kB/1178 kB 3%][0m[33m                                     12% [Waiting for headers][0m                         Get:13 http://old-releases.ubuntu.com/ubuntu oracular/main amd64 libhwasan0 amd64 14.2.0-4ubuntu2 [1634 kB]
[33m12% [13 libhwasan0 49.2 kB/1634 kB 3%][0m[33m                                      13% [Waiting for headers][0m                         Get:14 http://old-releases.ubuntu.com/ubuntu oracular/main amd64 libquadmath0 amd64 14.2.0-4ubuntu2 [153 kB]
[33m13% [14 libquadmath0 36.5 kB/153 kB 24%][0m[33m                                        13% [Waiting for headers][0m                         Get:15 http://old-releases.ubuntu.com/ubuntu oracular/main amd64 libgcc-14-dev amd64 14.2.0-4ubuntu2 [2814 kB]
[33m13% [15 libgcc-14-dev 51.5 kB/2814 kB 2%][0m[33m                                         15% [Waiting for headers][0m                         Get:16 http://old-releases.ubuntu.com/ubuntu oracular/main amd64 gcc-14-x86-64-linux-gnu amd64 14.2.0-4ubuntu2 [23.4 MB]
[33m15% [16 gcc-14-x86-64-linux-gnu 75.6 kB/23.4 MB 0%][0m[33m24% [16 gcc-14-x86-64-linux-gnu 17.6 MB/23.4 MB 75%][0m[33m                                                    28% [Waiting for headers][0m                         Get:17 http://old-releases.ubuntu.com/ubuntu oracular/main amd64 gcc-14 amd64 14.2.0-4ubuntu2 [522 kB]
[33m28% [17 gcc-14 49.4 kB/522 kB 9%][0m[33m                                 28% [Working][0m             Get:18 http://old-releases.ubuntu.com/ubuntu oracular/main amd64 gcc-x86-64-linux-gnu amd64 4:14.1.0-2ubuntu1 [1214 B]
             Get:19 http://old-releases.ubuntu.com/ubuntu oracular/main amd64 gcc amd64 4:14.1.0-2ubuntu1 [5000 B]
             Get:20 http://old-releases.ubuntu.com/ubuntu oracular/main amd64 libstdc++-14-dev amd64 14.2.0-4ubuntu2 [2501 kB]
[33m28% [20 libstdc++-14-dev 176 kB/2501 kB 7%][0m[33m                                           30% [Waiting for headers][0m                         Get:21 http://old-releases.ubuntu.com/ubuntu oracular/main amd64 g++-14-x86-64-linux-gnu amd64 14.2.0-4ubuntu2 [13.4 MB]
[33m30% [21 g++-14-x86-64-linux-gnu 42.9 kB/13.4 MB 0%][0m[33m37% [21 g++-14-x86-64-linux-gnu 13.0 MB/13.4 MB 97%][0m[33m                                                    37% [Waiting for headers][0m                         Get:22 http://old-releases.ubuntu.com/ubuntu oracular/main amd64 g++-14 amd64 14.2.0-4ubuntu2 [19.0 kB]
[33m37% [Waiting for headers][0m                         Get:23 http://old-releases.ubuntu.com/ubuntu oracular/main amd64 g++-x86-64-linux-gnu amd64 4:14.1.0-2ubuntu1 [966 B]
                         Get:24 http://old-releases.ubuntu.com/ubuntu oracular/main amd64 g++ amd64 4:14.1.0-2ubuntu1 [1100 B]
                         Get:25 http://old-releases.ubuntu.com/ubuntu oracular/main amd64 libdpkg-perl all 1.22.11ubuntu1 [279 kB]
[33m37% [25 libdpkg-perl 49.0 kB/279 kB 18%][0m[33m                                        37% [Waiting for headers][0m                         Get:26 http://old-releases.ubuntu.com/ubuntu oracular/main amd64 lto-disabled-list all 53 [12.2 kB]
                         Get:27 http://old-releases.ubuntu.com/ubuntu oracular/main amd64 dpkg-dev all 1.22.11ubuntu1 [1087 kB]
[33m37% [27 dpkg-dev 59.7 kB/1087 kB 5%][0m[33m                                    38% [Waiting for headers][0m                         Get:28 http://old-releases.ubuntu.com/ubuntu oracular/main amd64 build-essential amd64 12.10ubuntu1 [4928 B]
                         Get:29 http://old-releases.ubuntu.com/ubuntu oracular/universe amd64 node-fast-deep-equal all 3.1.3-3 [5844 B]
[33m38% [29 node-fast-deep-equal 5844 B/5844 B 100%][0m                                                Get:30 http://old-releases.ubuntu.com/ubuntu oracular/universe amd64 node-json-schema-traverse all 1.0.0-3 [6338 B]
                                                Get:31 http://old-releases.ubuntu.com/ubuntu oracular/universe amd64 node-jsonify all 0.0.1-1 [6724 B]
[33m                                                38% [Working][0m             Get:32 http://old-releases.ubuntu.com/ubuntu oracular/universe amd64 node-json-stable-stringify all 1.0.2+repack1+~cs1.0.34-2 [7270 B]
             Get:33 http://old-releases.ubuntu.com/ubuntu oracular/universe amd64 node-punycode all 2.2.3-2 [10.0 kB]
             Get:34 http://old-releases.ubuntu.com/ubuntu oracular/universe amd64 node-uri-js all 4.4.0+dfsg-8 [52.5 kB]
[33m38% [34 node-uri-js 52.5 kB/52.5 kB 100%][0m[33m                                         38% [Waiting for headers][0m                         Get:35 http://old-releases.ubuntu.com/ubuntu oracular/universe amd64 node-ajv all 8.12.0~ds+~2.1.1-5 [185 kB]
[33m38% [35 node-ajv 53.3 kB/185 kB 29%][0m[33m                                    38% [Waiting for headers][0m                         Get:36 http://old-releases.ubuntu.com/ubuntu oracular/universe amd64 libjs-inherits all 2.0.4-6 [3412 B]
[33m38% [Waiting for headers][0m                         Get:37 http://old-releases.ubuntu.com/ubuntu oracular/universe amd64 node-inherits all 2.0.4-6 [3004 B]
[33m38% [37 node-inherits 3004 B/3004 B 100%][0m[33m                                         38% [Waiting for headers][0m                         Get:38 http://old-releases.ubuntu.com/ubuntu oracular/universe amd64 node-core-util-is all 1.0.3-1 [4066 B]
[33m38% [38 node-core-util-is 4066 B/4066 B 100%][0m[33m                                             39% [Waiting for headers][0m                         Get:39 http://old-releases.ubuntu.com/ubuntu oracular/universe amd64 node-safe-buffer all 5.2.1+~cs2.1.2-3 [15.8 kB]
[33m39% [39 node-safe-buffer 15.8 kB/15.8 kB 100%][0m[33m                                              39% [Waiting for headers][0m                         Get:40 http://old-releases.ubuntu.com/ubuntu oracular/universe amd64 node-string-decoder all 1.3.0-6 [7044 B]
[33m39% [40 node-string-decoder 7044 B/7044 B 100%][0m[33m                                               39% [Waiting for headers][0m                         Get:41 http://old-releases.ubuntu.com/ubuntu oracular/universe amd64 node-process-nextick-args all 2.0.1-3 [3804 B]
[33m39% [41 node-process-nextick-args 3804 B/3804 B 100%][0m[33m                                                     39% [Waiting for headers][0m                         Get:42 http://old-releases.ubuntu.com/ubuntu oracular/universe amd64 node-util-deprecate all 1.0.2-3 [4202 B]
[33m39% [42 node-util-deprecate 4202 B/4202 B 100%][0m[33m                                               39% [Waiting for headers][0m                         Get:43 http://old-releases.ubuntu.com/ubuntu oracular/universe amd64 node-isarray all 2.0.5-4 [4024 B]
[33m39% [43 node-isarray 4024 B/4024 B 100%][0m[33m                                        39% [Waiting for headers][0m                         Get:44 http://old-releases.ubuntu.com/ubuntu oracular/universe amd64 node-readable-stream all 3.6.0+~cs3.0.0-4build1 [32.4 kB]
[33m39% [44 node-readable-stream 19.6 kB/32.4 kB 60%][0m[33m                                                 39% [Waiting for headers][0m                         Get:45 http://old-releases.ubuntu.com/ubuntu oracular/universe amd64 node-typedarray all 0.0.7-1 [9584 B]
[33m39% [Waiting for headers][0m                         Get:46 http://old-releases.ubuntu.com/ubuntu oracular/universe amd64 node-concat-stream all 2.0.0+~2.0.0-2 [6424 B]
[33m39% [Waiting for headers][0m                         Get:47 http://old-releases.ubuntu.com/ubuntu oracular/universe amd64 node-ms all 2.1.3+~cs0.7.31-3 [5738 B]
[33m39% [47 node-ms 5738 B/5738 B 100%][0m[33m                                   39% [Working][0m             Get:48 http://old-releases.ubuntu.com/ubuntu oracular/universe amd64 node-debug all 4.3.4+~cs4.1.7-1 [17.7 kB]
[33m39% [48 node-debug 17.7 kB/17.7 kB 100%][0m[33m                                        39% [Waiting for headers][0m                         Get:49 http://old-releases.ubuntu.com/ubuntu oracular/universe amd64 node-esutils all 2.0.3+~2.0.0-1 [13.0 kB]
[33m39% [49 node-esutils 11.8 kB/13.0 kB 91%][0m[33m                                         39% [Working][0m             Get:50 http://old-releases.ubuntu.com/ubuntu oracular/universe amd64 node-doctrine all 3.0.0-4 [18.3 kB]
[33m39% [50 node-doctrine 17.1 kB/18.3 kB 93%][0m[33m                                          39% [Waiting for headers][0m                         Get:51 http://old-releases.ubuntu.com/ubuntu oracular/universe amd64 node-eslint-visitor-keys all 3.3.0+~1.0.0-1 [14.4 kB]
[33m39% [51 node-eslint-visitor-keys 14.4 kB/14.4 kB 100%][0m[33m                                                      39% [Waiting for headers][0m                         Get:52 http://old-releases.ubuntu.com/ubuntu oracular/universe amd64 node-estraverse all 5.3.0+ds+~5.1.1-1 [11.9 kB]
[33m39% [52 node-estraverse 11.9 kB/11.9 kB 100%][0m[33m                                             39% [Waiting for headers][0m                         Get:53 http://old-releases.ubuntu.com/ubuntu oracular/universe amd64 node-object-assign all 4.1.1-7 [4686 B]
[33m39% [53 node-object-assign 4686 B/4686 B 100%][0m[33m                                              39% [Waiting for headers][0m                         Get:54 http://old-releases.ubuntu.com/ubuntu oracular/universe amd64 node-esrecurse all 4.3.0-2 [6136 B]
[33m39% [54 node-esrecurse 6136 B/6136 B 100%][0m[33m                                          39% [Waiting for headers][0m                         Get:55 http://old-releases.ubuntu.com/ubuntu oracular/universe amd64 node-eslint-scope all 7.1.1+~3.7.4-1 [31.5 kB]
[33m39% [55 node-eslint-scope 7227 B/31.5 kB 23%][0m[33m                                             39% [Waiting for headers][0m                         Get:56 http://old-releases.ubuntu.com/ubuntu oracular/universe amd64 node-espree all 9.4.1~dfsg-2 [21.0 kB]
[33m39% [56 node-espree 21.0 kB/21.0 kB 100%][0m[33m                                         39% [Working][0m             Get:57 http://old-releases.ubuntu.com/ubuntu oracular/universe amd64 node-esquery all 1.4.2~ds-1 [26.0 kB]
[33m39% [57 node-esquery 20.5 kB/26.0 kB 79%][0m[33m                                         39% [Working][0m             Get:58 http://old-releases.ubuntu.com/ubuntu oracular/universe amd64 node-eslint-utils all 3.0.0-3 [15.8 kB]
[33m39% [58 node-eslint-utils 15.8 kB/15.8 kB 100%][0m[33m                                               39% [Working][0m             Get:59 http://old-releases.ubuntu.com/ubuntu oracular/universe amd64 node-flatted all 3.2.7~ds-1 [10.0 kB]
[33m39% [Waiting for headers][0m                         Get:60 http://old-releases.ubuntu.com/ubuntu oracular/universe amd64 node-fs.realpath all 1.0.0-3 [6176 B]
[33m40% [Waiting for headers][0m                         Get:61 http://old-releases.ubuntu.com/ubuntu oracular/universe amd64 node-wrappy all 1.0.2-3 [3732 B]
[33m40% [61 node-wrappy 3732 B/3732 B 100%][0m[33m                                       40% [Working][0m             Get:62 http://old-releases.ubuntu.com/ubuntu oracular/universe amd64 node-once all 1.4.1-1 [4664 B]
[33m40% [62 node-once 4664 B/4664 B 100%][0m[33m                                     40% [Working][0m             Get:63 http://old-releases.ubuntu.com/ubuntu oracular/universe amd64 node-inflight all 1.0.6-2 [3940 B]
[33m40% [63 node-inflight 3940 B/3940 B 100%][0m[33m                                         40% [Waiting for headers][0m                         Get:64 http://old-releases.ubuntu.com/ubuntu oracular/universe amd64 node-balanced-match all 2.0.0-1 [4910 B]
[33m40% [64 node-balanced-match 4910 B/4910 B 100%][0m[33m                                               40% [Waiting for headers][0m                         Get:65 http://old-releases.ubuntu.com/ubuntu oracular/universe amd64 node-brace-expansion all 2.0.1+~1.1.0-1 [8072 B]
[33m40% [65 node-brace-expansion 7637 B/8072 B 95%][0m[33m                                               40% [Waiting for headers][0m                         Get:66 http://old-releases.ubuntu.com/ubuntu oracular/universe amd64 node-minimatch all 9.0.3-5 [78.2 kB]
[33m40% [66 node-minimatch 53.3 kB/78.2 kB 68%][0m[33m                                           40% [Waiting for headers][0m                         Get:67 http://old-releases.ubuntu.com/ubuntu oracular/universe amd64 node-glob all 8.1.0+~cs8.5.15-1 [137 kB]
[33m40% [67 node-glob 41.0 kB/137 kB 30%][0m[33m                                     40% [Waiting for headers][0m                         Get:68 http://old-releases.ubuntu.com/ubuntu oracular/universe amd64 node-rimraf all 3.0.2-2 [10.4 kB]
[33m                         40% [Working][0m             Get:69 http://old-releases.ubuntu.com/ubuntu oracular/universe amd64 node-write all 2.0.0~6.0.1+~3.0.4+~2.0.0+~1.0.0+~2.0.1-1 [16.0 kB]
[33m40% [69 node-write 16.0 kB/16.0 kB 100%][0m                                        Get:70 http://old-releases.ubuntu.com/ubuntu oracular/universe amd64 node-flat-cache all 3.0.4~6.0.1+~3.0.4+~2.0.0+~1.0.0+~2.0.1-1 [9050 B]
[33m40% [70 node-flat-cache 9050 B/9050 B 100%][0m[33m                                           40% [Waiting for headers][0m                         Get:71 http://old-releases.ubuntu.com/ubuntu oracular/universe amd64 node-file-entry-cache all 6.0.1+~3.0.4+~2.0.0+~1.0.0+~2.0.1-1 [12.2 kB]
[33m40% [71 node-file-entry-cache 12.2 kB/12.2 kB 100%][0m[33m                                                   40% [Waiting for headers][0m                         Get:72 http://old-releases.ubuntu.com/ubuntu oracular/universe amd64 node-functional-red-black-tree all 1.0.1+20181105-7 [14.3 kB]
[33m40% [72 node-functional-red-black-tree 14.3 kB/14.3 kB 100%][0m[33m                                                            40% [Waiting for headers][0m                         Get:73 http://old-releases.ubuntu.com/ubuntu oracular/universe amd64 node-is-extglob all 2.1.1-5 [4624 B]
[33m40% [73 node-is-extglob 4624 B/4624 B 100%][0m[33m                                           40% [Working][0m             Get:74 http://old-releases.ubuntu.com/ubuntu oracular/universe amd64 node-is-glob all 4.0.3-2 [6706 B]
[33m40% [74 node-is-glob 6706 B/6706 B 100%][0m[33m                                        40% [Waiting for headers][0m                         Get:75 http://old-releases.ubuntu.com/ubuntu oracular/universe amd64 node-path-dirname all 1.0.2-2 [4326 B]
[33m40% [75 node-path-dirname 4326 B/4326 B 100%][0m[33m                                             40% [Working][0m             Get:76 http://old-releases.ubuntu.com/ubuntu oracular/universe amd64 node-glob-parent all 6.0.2+~5.1.1-2 [7050 B]
[33m40% [76 node-glob-parent 7050 B/7050 B 100%][0m[33m                                            40% [Working][0m             Get:77 http://old-releases.ubuntu.com/ubuntu oracular/universe amd64 node-globals all 13.23.0-1 [11.7 kB]
[33m40% [77 node-globals 11.7 kB/11.7 kB 100%][0m[33m                                          40% [Waiting for headers][0m                         Get:78 http://old-releases.ubuntu.com/ubuntu oracular/universe amd64 node-resolve-from all 5.0.0+~3.1.0+~3.3.0+~2.0.0-1 [7332 B]
[33m40% [78 node-resolve-from 7332 B/7332 B 100%][0m[33m                                             40% [Waiting for headers][0m                         Get:79 http://old-releases.ubuntu.com/ubuntu oracular/universe amd64 node-imurmurhash all 0.1.4+dfsg+~0.1.1-2 [8504 B]
[33m40% [79 node-imurmurhash 8504 B/8504 B 100%][0m[33m                                            40% [Waiting for headers][0m                         Get:80 http://old-releases.ubuntu.com/ubuntu oracular/universe amd64 node-ignore all 5.2.1-1 [24.2 kB]
[33m40% [80 node-ignore 24.2 kB/24.2 kB 100%][0m[33m                                         40% [Working][0m             Get:81 http://old-releases.ubuntu.com/ubuntu oracular/universe amd64 node-prelude-ls all 1.2.1+dfsg-3 [9812 B]
[33m40% [81 node-prelude-ls 9812 B/9812 B 100%][0m[33m                                           41% [Waiting for headers][0m                         Get:82 http://old-releases.ubuntu.com/ubuntu oracular/universe amd64 node-type-check all 0.4.0+dfsg-3 [9318 B]
[33m41% [82 node-type-check 9318 B/9318 B 100%][0m[33m                                           41% [Waiting for headers][0m                         Get:83 http://old-releases.ubuntu.com/ubuntu oracular/universe amd64 node-levn all 0.4.1+dfsg-2 [10.3 kB]
[33m41% [83 node-levn 10.3 kB/10.3 kB 100%][0m[33m                                       41% [Waiting for headers][0m                         Get:84 http://old-releases.ubuntu.com/ubuntu oracular/universe amd64 node-lodash all 4.17.21+dfsg+~cs8.31.198.20210220-9 [469 kB]
[33m41% [84 node-lodash 6273 B/469 kB 1%][0m[33m                                     41% [Waiting for headers][0m                         Get:85 http://old-releases.ubuntu.com/ubuntu oracular/universe amd64 node-memfs all 3.4.12+~cs1.0.3-1 [41.0 kB]
[33m41% [85 node-memfs 41.0 kB/41.0 kB 100%][0m[33m                                        41% [Working][0m             Get:86 http://old-releases.ubuntu.com/ubuntu oracular/universe amd64 node-mkdirp all 1.0.4+~1.0.2-4 [11.3 kB]
[33m41% [86 node-mkdirp 11.3 kB/11.3 kB 100%][0m[33m                                         41% [Working][0m             Get:87 http://old-releases.ubuntu.com/ubuntu oracular/universe amd64 node-deep-is all 0.1.4-1 [5158 B]
[33m41% [87 node-deep-is 5158 B/5158 B 100%][0m                                        Get:88 http://old-releases.ubuntu.com/ubuntu oracular/universe amd64 node-fast-levenshtein all 2.0.6+ds-3 [6084 B]
[33m41% [88 node-fast-levenshtein 6084 B/6084 B 100%][0m[33m                                                 41% [Waiting for headers][0m                         Get:89 http://old-releases.ubuntu.com/ubuntu oracular/universe amd64 node-optionator all 0.9.1+dfsg+~cs1.2.3-1 [17.1 kB]
[33m41% [89 node-optionator 17.1 kB/17.1 kB 100%][0m                                             Get:90 http://old-releases.ubuntu.com/ubuntu oracular/universe amd64 node-progress all 2.0.3-2 [6704 B]
[33m                                             41% [90 node-progress 6704 B/6704 B 100%][0m[33m                                         41% [Waiting for headers][0m                         Get:91 http://old-releases.ubuntu.com/ubuntu oracular/universe amd64 libjs-regenerate all 1.4.2-3 [14.7 kB]
[33m41% [91 libjs-regenerate 14.7 kB/14.7 kB 100%][0m[33m                                              41% [Waiting for headers][0m                         Get:92 http://old-releases.ubuntu.com/ubuntu oracular/universe amd64 node-regenerate all 1.4.2-3 [2340 B]
[33m41% [Waiting for headers][0m                         Get:93 http://old-releases.ubuntu.com/ubuntu oracular/universe amd64 node-regenerate-unicode-properties all 10.1.0+ds-1 [54.7 kB]
[33m41% [93 node-regenerate-unicode-properties 19.9 kB/54.7 kB 36%][0m[33m                                                               41% [Waiting for headers][0m                         Get:94 http://old-releases.ubuntu.com/ubuntu oracular/universe amd64 node-regexpp all 3.2.0-5 [27.8 kB]
[33m41% [94 node-regexpp 27.8 kB/27.8 kB 100%][0m[33m                                          41% [Waiting for headers][0m                         Get:95 http://old-releases.ubuntu.com/ubuntu oracular/universe amd64 node-lru-cache all 10.0.1-3 [61.9 kB]
[33m41% [95 node-lru-cache 60.5 kB/61.9 kB 98%][0m[33m                                           41% [Working][0m             Get:96 http://old-releases.ubuntu.com/ubuntu oracular/universe amd64 node-semver all 7.6.1+~7.5.8-1 [45.1 kB]
[33m41% [96 node-semver 2606 B/45.1 kB 6%][0m[33m                                      42% [Waiting for headers][0m                         Get:97 http://old-releases.ubuntu.com/ubuntu oracular/universe amd64 node-strip-json-comments all 4.0.0-4 [5656 B]
[33m42% [97 node-strip-json-comments 5656 B/5656 B 100%][0m[33m                                                    42% [Working][0m             Get:98 http://old-releases.ubuntu.com/ubuntu oracular/universe amd64 node-json-schema all 0.4.0+~7.0.11-1 [13.4 kB]
[33m42% [98 node-json-schema 13.4 kB/13.4 kB 100%][0m[33m                                              42% [Working][0m             Get:99 http://old-releases.ubuntu.com/ubuntu oracular/universe amd64 node-v8-compile-cache all 2.4.0-2 [7686 B]
[33m42% [99 node-v8-compile-cache 7686 B/7686 B 100%][0m[33m                                                 42% [Waiting for headers][0m                         Get:100 http://old-releases.ubuntu.com/ubuntu oracular/universe amd64 eslint all 6.4.0~dfsg+~6.1.9-12 [354 kB]
[33m42% [100 eslint 63.8 kB/354 kB 18%][0m[33m                                   42% [Waiting for headers][0m                         Get:101 http://old-releases.ubuntu.com/ubuntu oracular/main amd64 libfakeroot amd64 1.36-1 [33.0 kB]
[33m42% [101 libfakeroot 33.0 kB/33.0 kB 100%][0m[33m42% [Connecting to old-releases.ubuntu.com (162.213.35.95)][0m                                                           Get:102 http://old-releases.ubuntu.com/ubuntu oracular/main amd64 fakeroot amd64 1.36-1 [67.6 kB]
[33m                                                           42% [102 fakeroot 14.2 kB/67.6 kB 21%][0m[33m                                      42% [Working][0m             Get:103 http://old-releases.ubuntu.com/ubuntu oracular/universe amd64 gyp all 0.16.2-1 [254 kB]
[33m42% [103 gyp 2604 B/254 kB 1%][0m[33m                              42% [Waiting for headers][0m                         Get:104 http://old-releases.ubuntu.com/ubuntu oracular/universe amd64 node-neo-async all 2.6.2+~cs3.0.0-3 [42.9 kB]
[33m42% [104 node-neo-async 4528 B/42.9 kB 11%][0m[33m                                           42% [Waiting for headers][0m                         Get:105 http://old-releases.ubuntu.com/ubuntu oracular/universe amd64 node-arrify all 2.0.1-3 [3688 B]
[33m42% [105 node-arrify 2680 B/3688 B 73%][0m[33m                                       42% [Waiting for headers][0m                         Get:106 http://old-releases.ubuntu.com/ubuntu oracular/universe amd64 node-is-plain-obj all 3.0.0-2 [3994 B]
[33m42% [106 node-is-plain-obj 1600 B/3994 B 40%][0m[33m                                             42% [Working][0m             Get:107 http://old-releases.ubuntu.com/ubuntu oracular/universe amd64 node-is-buffer all 2.0.5-2 [4128 B]
[33m42% [107 node-is-buffer 213 B/4128 B 5%][0m[33m                                        42% [Waiting for headers][0m                         Get:108 http://old-releases.ubuntu.com/ubuntu oracular/universe amd64 node-kind-of all 6.0.3+dfsg-2 [8628 B]
[33m42% [108 node-kind-of 2896 B/8628 B 34%][0m[33m                                        42% [Waiting for headers][0m                         Get:109 http://old-releases.ubuntu.com/ubuntu oracular/universe amd64 node-minimist all 1.2.8+~cs5.3.5-1 [10.2 kB]
[33m42% [109 node-minimist 2666 B/10.2 kB 26%][0m[33m                                          42% [Waiting for headers][0m                         Get:110 http://old-releases.ubuntu.com/ubuntu oracular/universe amd64 node-wordwrap all 1.0.0-4 [4644 B]
[33m42% [110 node-wordwrap 889 B/4644 B 19%][0m[33m                                        42% [Waiting for headers][0m                         Get:111 http://old-releases.ubuntu.com/ubuntu oracular/universe amd64 node-optimist all 0.6.1+~0.0.30-2 [13.8 kB]
[33m42% [111 node-optimist 1747 B/13.8 kB 13%][0m[33m                                          43% [Waiting for headers][0m                         Get:112 http://old-releases.ubuntu.com/ubuntu oracular/universe amd64 libjs-source-map all 0.7.0++dfsg2+really.0.6.1-15 [27.1 kB]
[33m43% [112 libjs-source-map 3577 B/27.1 kB 13%][0m[33m                                             43% [Waiting for headers][0m                         Get:113 http://old-releases.ubuntu.com/ubuntu oracular/universe amd64 node-source-map all 0.7.0++dfsg2+really.0.6.1-15 [42.8 kB]
[33m43% [113 node-source-map 8398 B/42.8 kB 20%][0m[33m                                            43% [Waiting for headers][0m                         Get:114 http://old-releases.ubuntu.com/ubuntu oracular/universe amd64 handlebars all 3:4.7.7+~4.1.0-1 [211 kB]
[33m43% [114 handlebars 14.2 kB/211 kB 7%][0m[33m                                      43% [Waiting for headers][0m                         Get:115 http://old-releases.ubuntu.com/ubuntu oracular/main amd64 javascript-common all 11+nmu1 [5936 B]
[33m43% [115 javascript-common 5936 B/5936 B 100%][0m[33m                                              43% [Working][0m             Get:116 http://old-releases.ubuntu.com/ubuntu oracular-updates/main amd64 libabsl20230802 amd64 20230802.1-4ubuntu1.2 [499 kB]
[33m43% [116 libabsl20230802 6948 B/499 kB 1%][0m[33m                                          43% [Waiting for headers][0m                         Get:117 http://old-releases.ubuntu.com/ubuntu oracular/main amd64 libalgorithm-diff-perl all 1.201-1 [41.8 kB]
[33m43% [117 libalgorithm-diff-perl 18.6 kB/41.8 kB 44%][0m[33m                                                    43% [Waiting for headers][0m                         Get:118 http://old-releases.ubuntu.com/ubuntu oracular/main amd64 libalgorithm-diff-xs-perl amd64 0.04-8build3 [11.2 kB]
[33m43% [118 libalgorithm-diff-xs-perl 5442 B/11.2 kB 49%][0m[33m                                                      43% [Waiting for headers][0m                         Get:119 http://old-releases.ubuntu.com/ubuntu oracular/main amd64 libalgorithm-merge-perl all 0.08-5 [11.4 kB]
[33m43% [119 libalgorithm-merge-perl 2664 B/11.4 kB 23%][0m[33m                                                    43% [Waiting for headers][0m                         Get:120 http://old-releases.ubuntu.com/ubuntu oracular/main amd64 libclone-perl amd64 0.46-1build3 [10.7 kB]
[33m43% [120 libclone-perl 5208 B/10.7 kB 49%][0m[33m                                          43% [Waiting for headers][0m                         Get:121 http://old-releases.ubuntu.com/ubuntu oracular/main amd64 libdata-dump-perl all 1.25-1 [25.9 kB]
[33m43% [121 libdata-dump-perl 2878 B/25.9 kB 11%][0m[33m                                              43% [Waiting for headers][0m                         Get:122 http://old-releases.ubuntu.com/ubuntu oracular/main amd64 libdrm-amdgpu1 amd64 2.4.122-1 [20.9 kB]
[33m43% [122 libdrm-amdgpu1 2728 B/20.9 kB 13%][0m[33m                                           43% [Waiting for headers][0m                         Get:123 http://old-releases.ubuntu.com/ubuntu oracular/main amd64 libpciaccess0 amd64 0.17-3build1 [18.6 kB]
[33m43% [123 libpciaccess0 18.5 kB/18.6 kB 99%][0m[33m                                           44% [Waiting for headers][0m                         Get:124 http://old-releases.ubuntu.com/ubuntu oracular/main amd64 libdrm-intel1 amd64 2.4.122-1 [64.6 kB]
[33m44% [124 libdrm-intel1 14.2 kB/64.6 kB 22%][0m[33m                                           44% [Waiting for headers][0m                         Get:125 http://old-releases.ubuntu.com/ubuntu oracular/main amd64 libdrm-nouveau2 amd64 2.4.122-1 [17.8 kB]
[33m44% [125 libdrm-nouveau2 15.9 kB/17.8 kB 89%][0m[33m                                             44% [Waiting for headers][0m                         Get:126 http://old-releases.ubuntu.com/ubuntu oracular/main amd64 libdrm-radeon1 amd64 2.4.122-1 [21.0 kB]
[33m44% [126 libdrm-radeon1 21.0 kB/21.0 kB 100%][0m[33m                                             44% [Waiting for headers][0m                         Get:127 http://old-releases.ubuntu.com/ubuntu oracular/main amd64 libwayland-server0 amd64 1.23.0-1 [35.1 kB]
[33m44% [127 libwayland-server0 17.1 kB/35.1 kB 49%][0m[33m                                                44% [Waiting for headers][0m                         Get:128 http://old-releases.ubuntu.com/ubuntu oracular/main amd64 libxcb-randr0 amd64 1.17.0-2 [17.9 kB]
[33m44% [128 libxcb-randr0 17.1 kB/17.9 kB 95%][0m[33m                                           44% [Waiting for headers][0m                         Get:129 http://old-releases.ubuntu.com/ubuntu oracular-updates/main amd64 libglapi-mesa amd64 24.2.8-1ubuntu1~24.10.1 [42.6 kB]
[33m44% [129 libglapi-mesa 18.5 kB/42.6 kB 43%][0m[33m                                           44% [Working][0m             Get:130 http://old-releases.ubuntu.com/ubuntu oracular/main amd64 libllvm19 amd64 1:19.1.1-1ubuntu1 [28.6 MB]
[33m44% [130 libllvm19 37.6 kB/28.6 MB 0%][0m[33m50% [130 libllvm19 11.3 MB/28.6 MB 40%][0m[33m58% [130 libllvm19 26.2 MB/28.6 MB 92%][0m                                       Get:131 http://old-releases.ubuntu.com/ubuntu oracular/main amd64 libx11-xcb1 amd64 2:1.8.7-1build1 [7800 B]
                                       Get:132 http://old-releases.ubuntu.com/ubuntu oracular/main amd64 libxcb-dri2-0 amd64 1.17.0-2 [7222 B]
                                       Get:133 http://old-releases.ubuntu.com/ubuntu oracular/main amd64 libxcb-dri3-0 amd64 1.17.0-2 [7508 B]
                                       Get:134 http://old-releases.ubuntu.com/ubuntu oracular/main amd64 libxcb-present0 amd64 1.17.0-2 [6064 B]
                                       Get:135 http://old-releases.ubuntu.com/ubuntu oracular/main amd64 libxcb-sync1 amd64 1.17.0-2 [9312 B]
[33m60% [135 libxcb-sync1 9312 B/9312 B 100%]                                              16.4 MB/s 2s[0m                                                                                                   Get:136 http://old-releases.ubuntu.com/ubuntu oracular/main amd64 libxcb-xfixes0 amd64 1.17.0-2 [10.2 kB]
                                                                                                   Get:137 http://old-releases.ubuntu.com/ubuntu oracular/main amd64 libxshmfence1 amd64 1.3-1build5 [4764 B]
                                                                                                   Get:138 http://old-releases.ubuntu.com/ubuntu oracular-updates/main amd64 mesa-libgallium amd64 24.2.8-1ubuntu1~24.10.1 [9907 kB]
[33m60% [138 mesa-libgallium 196 kB/9907 kB 2%]                                            16.4 MB/s 2s[0m[33m66% [Waiting for headers]                                                              16.4 MB/s 2s[0m                                                                                                   Get:139 http://old-releases.ubuntu.com/ubuntu oracular-updates/main amd64 libgbm1 amd64 24.2.8-1ubuntu1~24.10.1 [32.0 kB]
[33m66% [Waiting for headers]                                                              16.4 MB/s 2s[0m                                                                                                   Get:140 http://old-releases.ubuntu.com/ubuntu oracular/main amd64 libwayland-client0 amd64 1.23.0-1 [27.1 kB]
[33m66% [140 libwayland-client0 27.1 kB/27.1 kB 100%]                                      16.4 MB/s 2s[0m[33m66% [Working]                                                                          16.4 MB/s 2s[0m                                                                                                   Get:141 http://old-releases.ubuntu.com/ubuntu oracular/main amd64 libxcb-shm0 amd64 1.17.0-2 [5758 B]
[33m66% [141 libxcb-shm0 5758 B/5758 B 100%]                                               16.4 MB/s 2s[0m[33m66% [Working]                                                                          16.4 MB/s 2s[0m                                                                                                   Get:142 http://old-releases.ubuntu.com/ubuntu oracular-updates/main amd64 libegl-mesa0 amd64 24.2.8-1ubuntu1~24.10.1 [129 kB]
[33m66% [142 libegl-mesa0 24.6 kB/129 kB 19%]                                              16.4 MB/s 2s[0m[33m66% [Working]                                                                          16.4 MB/s 2s[0m                                                                                                   Get:143 http://old-releases.ubuntu.com/ubuntu oracular/main amd64 libencode-locale-perl all 1.05-3 [11.6 kB]
[33m66% [143 libencode-locale-perl 1722 B/11.6 kB 15%]                                     16.4 MB/s 2s[0m[33m66% [Working]                                                                          16.4 MB/s 2s[0m                                                                                                   Get:144 http://old-releases.ubuntu.com/ubuntu oracular/main amd64 libipc-system-simple-perl all 1.30-2 [22.3 kB]
[33m66% [144 libipc-system-simple-perl 0 B/22.3 kB 0%]                                     16.4 MB/s 2s[0m[33m66% [Waiting for headers]                                                              16.4 MB/s 2s[0m                                                                                                   Get:145 http://old-releases.ubuntu.com/ubuntu oracular/main amd64 libfile-basedir-perl all 0.09-2 [14.4 kB]
                                                                                                   Get:146 http://old-releases.ubuntu.com/ubuntu oracular/main amd64 liburi-perl all 5.28-1 [88.1 kB]
[33m66% [146 liburi-perl 65.2 kB/88.1 kB 74%]                                              16.4 MB/s 2s[0m[33m66% [Working]                                                                          16.4 MB/s 2s[0m                                                                                                   Get:147 http://old-releases.ubuntu.com/ubuntu oracular/main amd64 libfile-desktopentry-perl all 0.22-3 [16.8 kB]
[33m66% [147 libfile-desktopentry-perl 16.8 kB/16.8 kB 100%]                               16.4 MB/s 2s[0m[33m66% [Waiting for headers]                                                              16.4 MB/s 2s[0m                                                                                                   Get:148 http://old-releases.ubuntu.com/ubuntu oracular/main amd64 libfile-fcntllock-perl amd64 0.22-4ubuntu5 [30.7 kB]
[33m66% [148 libfile-fcntllock-perl 30.7 kB/30.7 kB 100%]                                  16.4 MB/s 2s[0m[33m66% [Waiting for headers]                                                              16.4 MB/s 2s[0m                                                                                                   Get:149 http://old-releases.ubuntu.com/ubuntu oracular/main amd64 libtimedate-perl all 2.3300-2 [34.0 kB]
[33m66% [149 libtimedate-perl 34.0 kB/34.0 kB 100%]                                        16.4 MB/s 2s[0m[33m66% [Waiting for headers]                                                              16.4 MB/s 2s[0m                                                                                                   Get:150 http://old-releases.ubuntu.com/ubuntu oracular/main amd64 libhttp-date-perl all 6.06-1 [10.2 kB]
[33m66% [150 libhttp-date-perl 10.2 kB/10.2 kB 100%]                                       16.4 MB/s 2s[0m                                                                                                   Get:151 http://old-releases.ubuntu.com/ubuntu oracular/main amd64 libfile-listing-perl all 6.16-1 [11.3 kB]
[33m66% [151 libfile-listing-perl 11.3 kB/11.3 kB 100%]                                    16.4 MB/s 2s[0m                                                                                                   Get:152 http://old-releases.ubuntu.com/ubuntu oracular/main amd64 libfile-mimeinfo-perl all 0.35-1 [40.3 kB]
[33m66% [152 libfile-mimeinfo-perl 40.3 kB/40.3 kB 100%]                                   16.4 MB/s 2s[0m[33m66% [Working]                                                                          16.4 MB/s 2s[0m                                                                                                   Get:153 http://old-releases.ubuntu.com/ubuntu oracular/main amd64 libfont-afm-perl all 1.20-4 [13.0 kB]
[33m66% [Waiting for headers]                                                              16.4 MB/s 2s[0m                                                                                                   Get:154 http://old-releases.ubuntu.com/ubuntu oracular/main amd64 libgdk-pixbuf2.0-common all 2.42.12+dfsg-1 [7888 B]
[33m66% [154 libgdk-pixbuf2.0-common 7888 B/7888 B 100%]                                   16.4 MB/s 2s[0m[33m66% [Waiting for headers]                                                              16.4 MB/s 2s[0m                                                                                                   Get:155 http://old-releases.ubuntu.com/ubuntu oracular/main amd64 libgdk-pixbuf-2.0-0 amd64 2.42.12+dfsg-1 [147 kB]
[33m66% [155 libgdk-pixbuf-2.0-0 27.2 kB/147 kB 18%]                                       16.4 MB/s 2s[0m[33m67% [Waiting for headers]                                                              16.4 MB/s 2s[0m                                                                                                   Get:156 http://old-releases.ubuntu.com/ubuntu oracular/main amd64 libgdk-pixbuf2.0-bin amd64 2.42.12+dfsg-1 [13.8 kB]
[33m67% [Waiting for headers]                                                              16.4 MB/s 2s[0m                                                                                                   Get:157 http://old-releases.ubuntu.com/ubuntu oracular/main amd64 libgl1-amber-dri amd64 21.3.9-0ubuntu2 [4212 kB]
[33m67% [157 libgl1-amber-dri 85.2 kB/4212 kB 2%]                                          16.4 MB/s 2s[0m[33m69% [Waiting for headers]                                                              16.4 MB/s 1s[0m                                                                                                   Get:158 http://old-releases.ubuntu.com/ubuntu oracular/main amd64 libvulkan1 amd64 1.3.290.0-1 [143 kB]
[33m69% [158 libvulkan1 65.8 kB/143 kB 46%]                                                16.4 MB/s 1s[0m                                                                                                   Get:159 http://old-releases.ubuntu.com/ubuntu oracular-updates/main amd64 libgl1-mesa-dri amd64 24.2.8-1ubuntu1~24.10.1 [34.6 kB]
[33m69% [159 libgl1-mesa-dri 34.6 kB/34.6 kB 100%]                                         16.4 MB/s 1s[0m                                                                                                   Get:160 http://old-releases.ubuntu.com/ubuntu oracular/main amd64 libxcb-glx0 amd64 1.17.0-2 [24.8 kB]
[33m69% [160 libxcb-glx0 24.8 kB/24.8 kB 100%]                                             16.4 MB/s 1s[0m[33m69% [Waiting for headers]                                                              16.4 MB/s 1s[0m                                                                                                   Get:161 http://old-releases.ubuntu.com/ubuntu oracular/main amd64 libxfixes3 amd64 1:6.0.0-2build1 [10.8 kB]
[33m69% [161 libxfixes3 10.8 kB/10.8 kB 100%]                                              16.4 MB/s 1s[0m[33m69% [Working]                                                                          16.4 MB/s 1s[0m                                                                                                   Get:162 http://old-releases.ubuntu.com/ubuntu oracular/main amd64 libxxf86vm1 amd64 1:1.1.4-1build4 [9282 B]
                                                                                                   Get:163 http://old-releases.ubuntu.com/ubuntu oracular-updates/main amd64 libglx-mesa0 amd64 24.2.8-1ubuntu1~24.10.1 [153 kB]
[33m69% [163 libglx-mesa0 69.2 kB/153 kB 45%]                                              16.4 MB/s 1s[0m[33m69% [Waiting for headers]                                                              16.4 MB/s 1s[0m                                                                                                   Get:164 http://old-releases.ubuntu.com/ubuntu oracular/main amd64 libhtml-tagset-perl all 3.24-1 [14.1 kB]
[33m69% [Waiting for headers]                                                              16.4 MB/s 1s[0m                                                                                                   Get:165 http://old-releases.ubuntu.com/ubuntu oracular/main amd64 libhtml-parser-perl amd64 3.83-1 [86.1 kB]
[33m69% [165 libhtml-parser-perl 53.3 kB/86.1 kB 62%]                                      16.4 MB/s 1s[0m[33m69% [Waiting for headers]                                                              16.4 MB/s 1s[0m                                                                                                   Get:166 http://old-releases.ubuntu.com/ubuntu oracular/main amd64 libio-html-perl all 1.004-3 [15.9 kB]
[33m69% [166 libio-html-perl 15.9 kB/15.9 kB 100%]                                         16.4 MB/s 1s[0m[33m70% [Working]                                                                          16.4 MB/s 1s[0m                                                                                                   Get:167 http://old-releases.ubuntu.com/ubuntu oracular/main amd64 liblwp-mediatypes-perl all 6.04-2 [20.1 kB]
[33m70% [167 liblwp-mediatypes-perl 20.1 kB/20.1 kB 100%]                                  16.4 MB/s 1s[0m[33m70% [Waiting for headers]                                                              16.4 MB/s 1s[0m                                                                                                   Get:168 http://old-releases.ubuntu.com/ubuntu oracular/main amd64 libhttp-message-perl all 6.46-1ubuntu1 [75.9 kB]
[33m70% [168 libhttp-message-perl 10.0 kB/75.9 kB 13%]                                     16.4 MB/s 1s[0m[33m70% [Waiting for headers]                                                              16.4 MB/s 1s[0m                                                                                                   Get:169 http://old-releases.ubuntu.com/ubuntu oracular/main amd64 libhtml-form-perl all 6.11-1 [32.1 kB]
                                                                                                   Get:170 http://old-releases.ubuntu.com/ubuntu oracular/main amd64 libhtml-tree-perl all 5.07-3 [200 kB]
[33m70% [170 libhtml-tree-perl 32.6 kB/200 kB 16%]                                         16.4 MB/s 1s[0m[33m70% [Waiting for headers]                                                              16.4 MB/s 1s[0m                                                                                                   Get:171 http://old-releases.ubuntu.com/ubuntu oracular/main amd64 libhtml-format-perl all 2.16-2 [36.9 kB]
[33m70% [Waiting for headers]                                                              16.4 MB/s 1s[0m                                                                                                   Get:172 http://old-releases.ubuntu.com/ubuntu oracular/main amd64 libhttp-cookies-perl all 6.11-1 [18.2 kB]
                                                                                                   Get:173 http://old-releases.ubuntu.com/ubuntu oracular/main amd64 libhttp-daemon-perl all 6.16-1 [22.4 kB]
[33m70% [173 libhttp-daemon-perl 22.4 kB/22.4 kB 100%]                                     16.4 MB/s 1s[0m[33m70% [Waiting for headers]                                                              16.4 MB/s 1s[0m                                                                                                   Get:174 http://old-releases.ubuntu.com/ubuntu oracular/main amd64 libhttp-negotiate-perl all 6.01-2 [12.4 kB]
[33m70% [174 libhttp-negotiate-perl 12.4 kB/12.4 kB 100%]                                  16.4 MB/s 1s[0m[33m70% [Waiting for headers]                                                              16.4 MB/s 1s[0m                                                                                                   Get:175 http://old-releases.ubuntu.com/ubuntu oracular/main amd64 x11-common all 1:7.7+23ubuntu3 [21.7 kB]
[33m70% [175 x11-common 21.7 kB/21.7 kB 100%]                                              16.4 MB/s 1s[0m[33m70% [Waiting for headers]                                                              16.4 MB/s 1s[0m                                                                                                   Get:176 http://old-releases.ubuntu.com/ubuntu oracular/main amd64 libice6 amd64 2:1.0.10-1build3 [41.4 kB]
[33m70% [176 libice6 40.3 kB/41.4 kB 97%]                                                  16.4 MB/s 1s[0m[33m70% [Waiting for headers]                                                              16.4 MB/s 1s[0m                                                                                                   Get:177 http://old-releases.ubuntu.com/ubuntu oracular/main amd64 perl-openssl-defaults amd64 7build3 [6626 B]
[33m70% [Waiting for headers]                                                              16.4 MB/s 1s[0m                                                                                                   Get:178 http://old-releases.ubuntu.com/ubuntu oracular/main amd64 libnet-ssleay-perl amd64 1.94-1build4 [316 kB]
[33m70% [178 libnet-ssleay-perl 64.0 kB/316 kB 20%]                                        16.4 MB/s 1s[0m[33m70% [Waiting for headers]                                                              16.4 MB/s 1s[0m                                                                                                   Get:179 http://old-releases.ubuntu.com/ubuntu oracular/main amd64 libio-socket-ssl-perl all 2.088-1 [200 kB]
[33m70% [179 libio-socket-ssl-perl 64.9 kB/200 kB 32%]                                     16.4 MB/s 1s[0m[33m71% [Waiting for headers]                                                              16.4 MB/s 1s[0m                                                                                                   Get:180 http://old-releases.ubuntu.com/ubuntu oracular/main amd64 libio-stringy-perl all 2.113-2 [45.3 kB]
[33m71% [180 libio-stringy-perl 44.4 kB/45.3 kB 98%]                                       16.4 MB/s 1s[0m[33m71% [Waiting for headers]                                                              16.4 MB/s 1s[0m                                                                                                   Get:181 http://old-releases.ubuntu.com/ubuntu oracular/universe amd64 libjs-async all 0.8.0-6 [24.1 kB]
[33m71% [181 libjs-async 24.1 kB/24.1 kB 100%]                                             16.4 MB/s 1s[0m[33m71% [Waiting for headers]                                                              16.4 MB/s 1s[0m                                                                                                   Get:182 http://old-releases.ubuntu.com/ubuntu oracular/universe amd64 libjs-events all 3.3.0+~3.0.0-3 [9762 B]
[33m71% [182 libjs-events 9762 B/9762 B 100%]                                              16.4 MB/s 1s[0m[33m71% [Waiting for headers]                                                              16.4 MB/s 1s[0m                                                                                                   Get:183 http://old-releases.ubuntu.com/ubuntu oracular/universe amd64 libjs-is-typedarray all 1.0.0-4 [3804 B]
[33m71% [183 libjs-is-typedarray 3804 B/3804 B 100%]                                       16.4 MB/s 1s[0m[33m71% [Waiting for headers]                                                              16.4 MB/s 1s[0m                                                                                                   Get:184 http://old-releases.ubuntu.com/ubuntu oracular/universe amd64 libjs-prettify all 2015.12.04+dfsg-1.1 [39.3 kB]
[33m71% [184 libjs-prettify 39.3 kB/39.3 kB 100%]                                          16.4 MB/s 1s[0m[33m71% [Waiting for headers]                                                              16.4 MB/s 1s[0m                                                                                                   Get:185 http://old-releases.ubuntu.com/ubuntu oracular/universe amd64 libjs-sprintf-js all 1.1.2+ds1+~1.1.2-1 [12.8 kB]
[33m71% [Waiting for headers]                                                              16.4 MB/s 1s[0m                                                                                                   Get:186 http://old-releases.ubuntu.com/ubuntu oracular/universe amd64 libjs-typedarray-to-buffer all 4.0.0-2 [4658 B]
[33m71% [186 libjs-typedarray-to-buffer 4658 B/4658 B 100%]                                16.4 MB/s 1s[0m[33m71% [Waiting for headers]                                                              16.4 MB/s 1s[0m                                                                                                   Get:187 http://old-releases.ubuntu.com/ubuntu oracular/universe amd64 node-lodash-packages all 4.17.21+dfsg+~cs8.31.198.20210220-9 [176 kB]
[33m71% [187 node-lodash-packages 61.4 kB/176 kB 35%]                                      16.4 MB/s 1s[0m[33m71% [Waiting for headers]                                                              16.4 MB/s 1s[0m                                                                                                   Get:188 http://old-releases.ubuntu.com/ubuntu oracular/universe amd64 node-function-bind all 1.1.2+~cs2.1.14-1 [20.3 kB]
[33m71% [Waiting for headers]                                                              16.4 MB/s 1s[0m                                                                                                   Get:189 http://old-releases.ubuntu.com/ubuntu oracular/universe amd64 node-object-inspect all 1.12.2+~cs1.8.1-1 [11.4 kB]
[33m71% [Waiting for headers]                                                              16.4 MB/s 1s[0m                                                                                                   Get:190 http://old-releases.ubuntu.com/ubuntu oracular/universe amd64 node-es-abstract all 1.20.4+~cs26.27.47-2 [139 kB]
[33m71% [190 node-es-abstract 49.0 kB/139 kB 35%]                                          16.4 MB/s 1s[0m[33m71% [Waiting for headers]                                                              16.4 MB/s 1s[0m                                                                                                   Get:191 http://old-releases.ubuntu.com/ubuntu oracular/universe amd64 node-resolve all 1.22.8+~cs5.34.15-2 [23.3 kB]
[33m71% [Waiting for headers]                                                              16.4 MB/s 1s[0m                                                                                                   Get:192 http://old-releases.ubuntu.com/ubuntu oracular/universe amd64 node-define-properties all 1.2.1+~cs2.2.3-1 [7472 B]
[33m71% [192 node-define-properties 0 B/7472 B 0%]                                         16.4 MB/s 1s[0m[33m71% [Working]                                                                          16.4 MB/s 1s[0m                                                                                                   Get:193 http://old-releases.ubuntu.com/ubuntu oracular/universe amd64 node-debbundle-es-to-primitive all 1.2.1+~cs9.7.25-2 [14.1 kB]
[33m71% [Waiting for headers]                                                              16.4 MB/s 1s[0m                                                                                                   Get:194 http://old-releases.ubuntu.com/ubuntu oracular/universe amd64 node-isobject all 4.0.0-2 [5374 B]
[33m71% [194 node-isobject 0 B/5374 B 0%]                                                  16.4 MB/s 1s[0m[33m71% [Working]                                                                          16.4 MB/s 1s[0m                                                                                                   Get:195 http://old-releases.ubuntu.com/ubuntu oracular/universe amd64 node-is-descriptor all 3.0.0-2 [5606 B]
[33m71% [195 node-is-descriptor 0 B/5606 B 0%]                                             16.4 MB/s 1s[0m[33m71% [Waiting for headers]                                                              16.4 MB/s 1s[0m                                                                                                   Get:196 http://old-releases.ubuntu.com/ubuntu oracular/universe amd64 node-define-property all 2.0.2+really+2.0.2-3 [5846 B]
[33m72% [Waiting for headers]                                                              16.4 MB/s 1s[0m                                                                                                   Get:197 http://old-releases.ubuntu.com/ubuntu oracular/universe amd64 node-defined all 1.0.1+~1.0.0-1 [5276 B]
[33m72% [197 node-defined 0 B/5276 B 0%]                                                   16.4 MB/s 1s[0m[33m72% [Working]                                                                          16.4 MB/s 1s[0m                                                                                                   Get:198 http://old-releases.ubuntu.com/ubuntu oracular/universe amd64 node-abbrev all 1.1.1+~1.1.2-1 [5784 B]
[33m72% [Waiting for headers]                                                              16.4 MB/s 1s[0m                                                                                                   Get:199 http://old-releases.ubuntu.com/ubuntu oracular/universe amd64 node-archy all 1.0.0-6 [4588 B]
[33m72% [199 node-archy 0 B/4588 B 0%]                                                     16.4 MB/s 1s[0m                                                                                                   Get:200 http://old-releases.ubuntu.com/ubuntu oracular/universe amd64 node-async all 0.8.0-6 [2614 B]
[33m72% [200 node-async 2614 B/2614 B 100%]                                                16.4 MB/s 1s[0m[33m72% [Waiting for headers]                                                              16.4 MB/s 1s[0m                                                                                                   Get:201 http://old-releases.ubuntu.com/ubuntu oracular/universe amd64 node-convert-source-map all 1.9.0+~1.5.2-1 [8332 B]
                                                                                                   Get:202 http://old-releases.ubuntu.com/ubuntu oracular/universe amd64 node-decamelize all 4.0.0-2 [4016 B]
[33m72% [Connecting to old-releases.ubuntu.com (162.213.35.95)]                            16.4 MB/s 1s[0m                                                                                                   Get:203 http://old-releases.ubuntu.com/ubuntu oracular/universe amd64 node-es6-error all 4.1.1-5 [5802 B]
[33m72% [203 node-es6-error 5802 B/5802 B 100%]                                            16.4 MB/s 1s[0m[33m72% [Working]                                                                          16.4 MB/s 1s[0m                                                                                                   Get:204 http://old-releases.ubuntu.com/ubuntu oracular/universe amd64 node-esprima all 4.0.1+ds+~4.0.3-2 [69.3 kB]
[33m72% [204 node-esprima 5501 B/69.3 kB 8%]                                               16.4 MB/s 1s[0m[33m72% [Waiting for headers]                                                              16.4 MB/s 1s[0m                                                                                                   Get:205 http://old-releases.ubuntu.com/ubuntu oracular/universe amd64 node-escodegen all 2.1.0+dfsg+~0.0.8-1 [23.5 kB]
[33m72% [205 node-escodegen 2563 B/23.5 kB 11%]                                            16.4 MB/s 1s[0m[33m72% [Waiting for headers]                                                              16.4 MB/s 1s[0m                                                                                                   Get:206 http://old-releases.ubuntu.com/ubuntu oracular/universe amd64 node-commondir all 1.0.1+~1.0.0-1 [4400 B]
[33m72% [206 node-commondir 1982 B/4400 B 45%]                                             16.4 MB/s 1s[0m[33m72% [Waiting for headers]                                                              16.4 MB/s 1s[0m                                                                                                   Get:207 http://old-releases.ubuntu.com/ubuntu oracular/universe amd64 node-is-number all 7.0.0-4 [5894 B]
[33m72% [207 node-is-number 189 B/5894 B 3%]                                               16.4 MB/s 1s[0m[33m72% [Waiting for headers]                                                              16.4 MB/s 1s[0m                                                                                                   Get:208 http://old-releases.ubuntu.com/ubuntu oracular/universe amd64 node-repeat-string all 1.6.1+repack-1 [5660 B]
[33m72% [208 node-repeat-string 2694 B/5660 B 48%]                                         16.4 MB/s 1s[0m[33m72% [Waiting for headers]                                                              16.4 MB/s 1s[0m                                                                                                   Get:209 http://old-releases.ubuntu.com/ubuntu oracular/universe amd64 node-to-regex-range all 5.0.1-4 [10.7 kB]
[33m72% [209 node-to-regex-range 2536 B/10.7 kB 24%]                                       16.4 MB/s 1s[0m[33m72% [Waiting for headers]                                                              16.4 MB/s 1s[0m                                                                                                   Get:210 http://old-releases.ubuntu.com/ubuntu oracular/universe amd64 node-fill-range all 7.1.1+~7.0.3-1 [8928 B]
[33m72% [210 node-fill-range 231 B/8928 B 3%]                                              16.4 MB/s 1s[0m[33m72% [Waiting for headers]                                                              16.4 MB/s 1s[0m                                                                                                   Get:211 http://old-releases.ubuntu.com/ubuntu oracular/universe amd64 node-braces all 3.0.3+~3.0.4-1 [19.1 kB]
[33m72% [211 node-braces 2597 B/19.1 kB 14%]                                               16.4 MB/s 1s[0m[33m72% [Waiting for headers]                                                              16.4 MB/s 1s[0m                                                                                                   Get:212 http://old-releases.ubuntu.com/ubuntu oracular/universe amd64 node-normalize-path all 3.0.0+~3.0.0-1 [6718 B]
[33m72% [212 node-normalize-path 536 B/6718 B 8%]                                          16.4 MB/s 1s[0m[33m72% [Waiting for headers]                                                              16.4 MB/s 1s[0m                                                                                                   Get:213 http://old-releases.ubuntu.com/ubuntu oracular/universe amd64 node-anymatch all 3.1.3+~cs4.6.1-2 [31.3 kB]
[33m72% [213 node-anymatch 2216 B/31.3 kB 7%]                                              16.4 MB/s 1s[0m[33m72% [Waiting for headers]                                                              16.4 MB/s 1s[0m                                                                                                   Get:214 http://old-releases.ubuntu.com/ubuntu oracular/universe amd64 node-micromatch all 4.0.7+~4.0.9-1 [23.8 kB]
[33m72% [214 node-micromatch 2480 B/23.8 kB 10%]                                           16.4 MB/s 1s[0m[33m72% [Waiting for headers]                                                              16.4 MB/s 1s[0m                                                                                                   Get:215 http://old-releases.ubuntu.com/ubuntu oracular/universe amd64 node-pify all 5.0.0+~cs5.0.1-1 [7148 B]
[33m72% [215 node-pify 5503 B/7148 B 77%]                                                  16.4 MB/s 1s[0m[33m72% [Waiting for headers]                                                              16.4 MB/s 1s[0m                                                                                                   Get:216 http://old-releases.ubuntu.com/ubuntu oracular/universe amd64 node-path-type all 4.0.0-3 [3934 B]
[33m72% [216 node-path-type 2608 B/3934 B 66%]                                             16.4 MB/s 1s[0m[33m72% [Working]                                                                          16.4 MB/s 1s[0m                                                                                                   Get:217 http://old-releases.ubuntu.com/ubuntu oracular/universe amd64 node-n3 all 1.16.3+~1.2.3+~1.10.4-1 [37.7 kB]
[33m72% [217 node-n3 2728 B/37.7 kB 7%]                                                    16.4 MB/s 1s[0m[33m72% [Waiting for headers]                                                              16.4 MB/s 1s[0m                                                                                                   Get:218 http://old-releases.ubuntu.com/ubuntu oracular/universe amd64 node-slash all 4.0.0-3 [4326 B]
[33m72% [218 node-slash 4326 B/4326 B 100%]                                                16.4 MB/s 1s[0m[33m73% [Waiting for headers]                                                              16.4 MB/s 1s[0m                                                                                                   Get:219 http://old-releases.ubuntu.com/ubuntu oracular/universe amd64 node-globby all 13.1.3+~cs16.25.40-2 [41.4 kB]
[33m73% [219 node-globby 3537 B/41.4 kB 9%]                                                16.4 MB/s 1s[0m[33m73% [Waiting for headers]                                                              16.4 MB/s 1s[0m                                                                                                   Get:220 http://old-releases.ubuntu.com/ubuntu oracular/universe amd64 node-graceful-fs all 4.2.10-1 [14.0 kB]
[33m73% [220 node-graceful-fs 4832 B/14.0 kB 34%]                                          16.4 MB/s 1s[0m[33m73% [Waiting for headers]                                                              16.4 MB/s 1s[0m                                                                                                   Get:221 http://old-releases.ubuntu.com/ubuntu oracular/universe amd64 node-is-path-cwd all 2.2.0-2 [3650 B]
[33m73% [221 node-is-path-cwd 2104 B/3650 B 58%]                                           16.4 MB/s 1s[0m[33m73% [Waiting for headers]                                                              16.4 MB/s 1s[0m                                                                                                   Get:222 http://old-releases.ubuntu.com/ubuntu oracular/universe amd64 node-path-is-inside all 1.0.2+~1.0.0-1 [5098 B]
[33m73% [222 node-path-is-inside 5098 B/5098 B 100%]                                       16.4 MB/s 1s[0m[33m73% [Waiting for headers]                                                              16.4 MB/s 1s[0m                                                                                                   Get:223 http://old-releases.ubuntu.com/ubuntu oracular/universe amd64 node-is-path-inside all 3.0.3-2 [3982 B]
[33m73% [223 node-is-path-inside 2608 B/3982 B 65%]                                        16.4 MB/s 1s[0m[33m73% [Waiting for headers]                                                              16.4 MB/s 1s[0m                                                                                                   Get:224 http://old-releases.ubuntu.com/ubuntu oracular/universe amd64 node-escape-string-regexp all 4.0.0-2 [4328 B]
[33m73% [224 node-escape-string-regexp 2607 B/4328 B 60%]                                  16.4 MB/s 1s[0m[33m73% [Waiting for headers]                                                              16.4 MB/s 1s[0m                                                                                                   Get:225 http://old-releases.ubuntu.com/ubuntu oracular/universe amd64 node-indent-string all 4.0.0-2 [4122 B]
[33m73% [225 node-indent-string 4122 B/4122 B 100%]                                        16.4 MB/s 1s[0m[33m73% [Waiting for headers]                                                              16.4 MB/s 1s[0m                                                                                                   Get:226 http://old-releases.ubuntu.com/ubuntu oracular/universe amd64 node-p-map all 4.0.0+~3.1.0+~3.0.1-2 [8048 B]
[33m73% [226 node-p-map 2607 B/8048 B 32%]                                                 16.4 MB/s 1s[0m[33m73% [Waiting for headers]                                                              16.4 MB/s 1s[0m                                                                                                   Get:227 http://old-releases.ubuntu.com/ubuntu oracular/universe amd64 node-del all 7.0.0-5 [6928 B]
[33m73% [227 node-del 2607 B/6928 B 38%]                                                   16.4 MB/s 1s[0m[33m73% [Waiting for headers]                                                              16.4 MB/s 1s[0m                                                                                                   Get:228 http://old-releases.ubuntu.com/ubuntu oracular/universe amd64 node-make-dir all 3.1.0-3 [6096 B]
[33m73% [228 node-make-dir 5526 B/6096 B 91%]                                              16.4 MB/s 1s[0m[33m73% [Waiting for headers]                                                              16.4 MB/s 1s[0m                                                                                                   Get:229 http://old-releases.ubuntu.com/ubuntu oracular/universe amd64 node-p-limit all 4.0.0+~cs4.0.0-5 [7722 B]
[33m73% [229 node-p-limit 4933 B/7722 B 64%]                                               16.4 MB/s 1s[0m[33m73% [Waiting for headers]                                                              16.4 MB/s 1s[0m                                                                                                   Get:230 http://old-releases.ubuntu.com/ubuntu oracular/universe amd64 node-p-locate all 6.0.0-12 [5340 B]
[33m73% [230 node-p-locate 2714 B/5340 B 51%]                                              16.4 MB/s 1s[0m[33m73% [Waiting for headers]                                                              16.4 MB/s 1s[0m                                                                                                   Get:231 http://old-releases.ubuntu.com/ubuntu oracular/universe amd64 node-locate-path all 7.1.1-2 [5448 B]
[33m73% [231 node-locate-path 2877 B/5448 B 53%]                                           16.4 MB/s 1s[0m[33m73% [Working]                                                                          16.4 MB/s 1s[0m                                                                                                   Get:232 http://old-releases.ubuntu.com/ubuntu oracular/universe amd64 node-path-exists all 5.0.0-8 [4602 B]
[33m73% [232 node-path-exists 4602 B/4602 B 100%]                                          16.4 MB/s 1s[0m                                                                                                   Get:233 http://old-releases.ubuntu.com/ubuntu oracular/universe amd64 node-find-up all 6.3.0-7 [9340 B]
[33m73% [233 node-find-up 4096 B/9340 B 44%]                                               16.4 MB/s 1s[0m[33m73% [Waiting for headers]                                                              16.4 MB/s 1s[0m                                                                                                   Get:234 http://old-releases.ubuntu.com/ubuntu oracular/universe amd64 node-pkg-dir all 5.0.0-2 [4270 B]
[33m73% [234 node-pkg-dir 4270 B/4270 B 100%]                                              16.4 MB/s 1s[0m[33m73% [Working]                                                                          16.4 MB/s 1s[0m                                                                                                   Get:235 http://old-releases.ubuntu.com/ubuntu oracular/universe amd64 node-find-cache-dir all 3.3.2+~3.2.1-1 [6210 B]
[33m73% [235 node-find-cache-dir 5503 B/6210 B 89%]                                        16.4 MB/s 1s[0m[33m73% [Waiting for headers]                                                              16.4 MB/s 1s[0m                                                                                                   Get:236 http://old-releases.ubuntu.com/ubuntu oracular/universe amd64 node-signal-exit all 4.1.0-7 [14.3 kB]
[33m73% [236 node-signal-exit 2606 B/14.3 kB 18%]                                          16.4 MB/s 1s[0m[33m73% [Waiting for headers]                                                              16.4 MB/s 1s[0m                                                                                                   Get:237 http://old-releases.ubuntu.com/ubuntu oracular/universe amd64 node-foreground-child all 3.1.1-2 [12.4 kB]
[33m73% [237 node-foreground-child 5412 B/12.4 kB 44%]                                     16.4 MB/s 1s[0m[33m73% [Waiting for headers]                                                              16.4 MB/s 1s[0m                                                                                                   Get:238 http://old-releases.ubuntu.com/ubuntu oracular/universe amd64 node-is-stream all 3.0.0-4 [5106 B]
[33m73% [238 node-is-stream 4291 B/5106 B 84%]                                             16.4 MB/s 1s[0m[33m73% [Waiting for headers]                                                              16.4 MB/s 1s[0m                                                                                                   Get:239 http://old-releases.ubuntu.com/ubuntu oracular/universe amd64 node-is-windows all 1.0.2+~cs1.0.0-1 [5980 B]
[33m73% [239 node-is-windows 1792 B/5980 B 30%]                                            16.4 MB/s 1s[0m[33m73% [Waiting for headers]                                                              16.4 MB/s 1s[0m                                                                                                   Get:240 http://old-releases.ubuntu.com/ubuntu oracular/universe amd64 node-ampproject-remapping all 2.2.0+~cs5.15.37-1 [62.4 kB]
[33m73% [240 node-ampproject-remapping 4210 B/62.4 kB 7%]                                  16.4 MB/s 1s[0m[33m73% [Waiting for headers]                                                              16.4 MB/s 1s[0m                                                                                                   Get:241 http://old-releases.ubuntu.com/ubuntu oracular/universe amd64 node-sprintf-js all 1.1.2+ds1+~1.1.2-1 [3916 B]
[33m74% [Waiting for headers]                                                              16.4 MB/s 1s[0m                                                                                                   Get:242 http://old-releases.ubuntu.com/ubuntu oracular/universe amd64 node-argparse all 2.0.1-2 [33.2 kB]
[33m74% [242 node-argparse 8398 B/33.2 kB 25%]                                             16.4 MB/s 1s[0m[33m74% [Waiting for headers]                                                              16.4 MB/s 1s[0m                                                                                                   Get:243 http://old-releases.ubuntu.com/ubuntu oracular/universe amd64 node-js-yaml all 4.1.0+dfsg+~4.0.5-7 [61.9 kB]
[33m74% [243 node-js-yaml 3852 B/61.9 kB 6%]                                               16.4 MB/s 1s[0m[33m74% [Waiting for headers]                                                              16.4 MB/s 1s[0m                                                                                                   Get:244 http://old-releases.ubuntu.com/ubuntu oracular/universe amd64 node-nopt all 5.0.0-4 [10.9 kB]
[33m74% [244 node-nopt 3170 B/10.9 kB 29%]                                                 16.4 MB/s 1s[0m[33m74% [Waiting for headers]                                                              16.4 MB/s 1s[0m                                                                                                   Get:245 http://old-releases.ubuntu.com/ubuntu oracular/universe amd64 node-npm-run-path all 5.1.0+~4.0.0-8 [6402 B]
[33m74% [245 node-npm-run-path 5503 B/6402 B 86%]                                          16.4 MB/s 1s[0m                                                                                                   Get:246 http://old-releases.ubuntu.com/ubuntu oracular/universe amd64 node-shebang-regex all 3.0.0-2 [3504 B]
[33m74% [246 node-shebang-regex 2608 B/3504 B 74%]                                         16.4 MB/s 1s[0m[33m74% [Working]                                                                          16.4 MB/s 1s[0m                                                                                                   Get:247 http://old-releases.ubuntu.com/ubuntu oracular/universe amd64 node-shebang-command all 2.0.0-1 [3456 B]
[33m74% [247 node-shebang-command 0 B/3456 B 0%]                                           16.4 MB/s 1s[0m                                                                                                   Get:248 http://old-releases.ubuntu.com/ubuntu oracular/universe amd64 node-strip-bom all 4.0.0-2 [4158 B]
[33m74% [248 node-strip-bom 4158 B/4158 B 100%]                                            16.4 MB/s 1s[0m[33m74% [Waiting for headers]                                                              16.4 MB/s 1s[0m                                                                                                   Get:249 http://old-releases.ubuntu.com/ubuntu oracular/universe amd64 node-has-flag all 5.0.1-1 [4444 B]
[33m74% [Waiting for headers]                                                              16.4 MB/s 1s[0m                                                                                                   Get:250 http://old-releases.ubuntu.com/ubuntu oracular/universe amd64 node-supports-color all 8.1.1+~8.1.1-1 [7048 B]
[33m74% [250 node-supports-color 5503 B/7048 B 78%]                                        16.4 MB/s 1s[0m[33m74% [Waiting for headers]                                                              16.4 MB/s 1s[0m                                                                                                   Get:251 http://old-releases.ubuntu.com/ubuntu oracular/universe amd64 node-util all 0.12.5+~1.0.10-1 [3760 B]
[33m74% [251 node-util 3760 B/3760 B 100%]                                                 16.4 MB/s 1s[0m[33m74% [Working]                                                                          16.4 MB/s 1s[0m                                                                                                   Get:252 http://old-releases.ubuntu.com/ubuntu oracular/universe amd64 node-assert all 2.0.0+~cs3.9.8-2 [26.2 kB]
[33m74% [252 node-assert 5502 B/26.2 kB 21%]                                               16.4 MB/s 1s[0m[33m74% [Waiting for headers]                                                              16.4 MB/s 1s[0m                                                                                                   Get:253 http://old-releases.ubuntu.com/ubuntu oracular/universe amd64 node-babel-plugin-add-module-exports all 1.0.4+dfsg1~cs5.8.0-4 [8860 B]
[33m74% [253 node-babel-plugin-add-module-exports 5071 B/8860 B 57%]                       16.4 MB/s 1s[0m[33m74% [Waiting for headers]                                                              16.4 MB/s 1s[0m                                                                                                   Get:254 http://old-releases.ubuntu.com/ubuntu oracular/universe amd64 node-regenerator-runtime all 0.15.2+~0.10.8-1 [10.9 kB]
[33m74% [254 node-regenerator-runtime 1713 B/10.9 kB 16%]                                  16.4 MB/s 1s[0m[33m74% [Waiting for headers]                                                              16.4 MB/s 1s[0m                                                                                                   Get:255 http://old-releases.ubuntu.com/ubuntu oracular/universe amd64 node-babel7-runtime all 7.20.15+ds1+~cs214.269.168-7 [43.2 kB]
[33m74% [255 node-babel7-runtime 4977 B/43.2 kB 12%]                                       16.4 MB/s 1s[0m[33m74% [Waiting for headers]                                                              16.4 MB/s 1s[0m                                                                                                   Get:256 http://old-releases.ubuntu.com/ubuntu oracular/universe amd64 node-babel-helper-define-polyfill-provider all 0.3.3~0~20220913+ds1-1 [28.4 kB]
[33m74% [256 node-babel-helper-define-polyfill-provider 2031 B/28.4 kB 7%]                 16.4 MB/s 1s[0m[33m74% [Waiting for headers]                                                              16.4 MB/s 1s[0m                                                                                                   Get:257 http://old-releases.ubuntu.com/ubuntu oracular/universe amd64 node-babel-plugin-polyfill-corejs2 all 0.3.3~0~20220913+ds1-1 [17.2 kB]
[33m74% [257 node-babel-plugin-polyfill-corejs2 3868 B/17.2 kB 23%]                        16.4 MB/s 1s[0m[33m74% [Waiting for headers]                                                              16.4 MB/s 1s[0m                                                                                                   Get:258 http://old-releases.ubuntu.com/ubuntu oracular/universe amd64 node-caniuse-lite all 1.0.30001620+dfsg+~1.0.5-2 [249 kB]
[33m74% [258 node-caniuse-lite 892 B/249 kB 0%]                                            16.4 MB/s 1s[0m[33m74% [Waiting for headers]                                                              16.4 MB/s 1s[0m                                                                                                   Get:259 http://old-releases.ubuntu.com/ubuntu oracular/universe amd64 node-electron-to-chromium all 1.4.773-1 [30.0 kB]
[33m74% [259 node-electron-to-chromium 30.0 kB/30.0 kB 100%]                               16.4 MB/s 1s[0m                                                                                                   Get:260 http://old-releases.ubuntu.com/ubuntu oracular/universe amd64 node-picocolors all 1.0.0-4 [6176 B]
[33m75% [260 node-picocolors 6176 B/6176 B 100%]                                           16.4 MB/s 1s[0m[33m75% [Waiting for headers]                                                              16.4 MB/s 1s[0m                                                                                                   Get:261 http://old-releases.ubuntu.com/ubuntu oracular/universe amd64 node-browserslist all 4.23.0+~cs6.1.32-1 [75.7 kB]
[33m75% [261 node-browserslist 25.3 kB/75.7 kB 33%]                                        16.4 MB/s 1s[0m[33m75% [Working]                                                                          16.4 MB/s 1s[0m                                                                                                   Get:262 http://old-releases.ubuntu.com/ubuntu oracular/universe amd64 node-core-js-compat all 3.33.2-1build2 [39.1 kB]
[33m75% [262 node-core-js-compat 39.1 kB/39.1 kB 100%]                                     16.4 MB/s 1s[0m                                                                                                   Get:263 http://old-releases.ubuntu.com/ubuntu oracular/universe amd64 node-babel-plugin-polyfill-corejs3 all 0.6.0~0~20220913+ds1-1 [30.2 kB]
[33m75% [263 node-babel-plugin-polyfill-corejs3 30.2 kB/30.2 kB 100%]                      16.4 MB/s 1s[0m                                                                                                   Get:264 http://old-releases.ubuntu.com/ubuntu oracular/universe amd64 node-babel-plugin-polyfill-regenerator all 0.4.1~0~20220913+ds1-1 [4366 B]
[33m75% [Waiting for headers]                                                              16.4 MB/s 1s[0m                                                                                                   Get:265 http://old-releases.ubuntu.com/ubuntu oracular/universe amd64 node-color-name all 1.1.4+~1.1.1-2 [6076 B]
                                                                                                   Get:266 http://old-releases.ubuntu.com/ubuntu oracular/universe amd64 node-color-convert all 2.0.1+~cs2.0.0-2 [12.8 kB]
                                                                                                   Get:267 http://old-releases.ubuntu.com/ubuntu oracular/universe amd64 node-ansi-styles all 6.2.1-3 [8830 B]
[33m75% [Waiting for headers]                                                              16.4 MB/s 1s[0m                                                                                                   Get:268 http://old-releases.ubuntu.com/ubuntu oracular/universe amd64 node-chalk all 5.3.0-1build1 [18.8 kB]
[33m75% [268 node-chalk 18.8 kB/18.8 kB 100%]                                              16.4 MB/s 1s[0m[33m75% [Waiting for headers]                                                              16.4 MB/s 1s[0m                                                                                                   Get:269 http://old-releases.ubuntu.com/ubuntu oracular/universe amd64 node-for-in all 1.0.2-4 [4856 B]
[33m75% [269 node-for-in 4856 B/4856 B 100%]                                               16.4 MB/s 1s[0m                                                                                                   Get:270 http://old-releases.ubuntu.com/ubuntu oracular/universe amd64 node-for-own all 1.0.0-3 [4708 B]
[33m75% [Waiting for headers]                                                              16.4 MB/s 1s[0m                                                                                                   Get:271 http://old-releases.ubuntu.com/ubuntu oracular/universe amd64 node-is-plain-object all 5.0.0-7 [6338 B]
                                                                                                   Get:272 http://old-releases.ubuntu.com/ubuntu oracular/universe amd64 node-is-extendable all 1.0.1-3 [5258 B]
[33m75% [272 node-is-extendable 5258 B/5258 B 100%]                                        16.4 MB/s 1s[0m[33m75% [Waiting for headers]                                                              16.4 MB/s 1s[0m                                                                                                   Get:273 http://old-releases.ubuntu.com/ubuntu oracular/universe amd64 node-clone-deep all 4.0.1+~cs7.0.2-1 [6822 B]
[33m75% [Waiting for headers]                                                              16.4 MB/s 1s[0m                                                                                                   Get:274 http://old-releases.ubuntu.com/ubuntu oracular/universe amd64 node-commander all 9.4.1-1 [50.6 kB]
[33m75% [274 node-commander 11.3 kB/50.6 kB 22%]                                           16.4 MB/s 1s[0m[33m75% [Waiting for headers]                                                              16.4 MB/s 1s[0m                                                                                                   Get:275 http://old-releases.ubuntu.com/ubuntu oracular/universe amd64 node-core-js all 3.33.2-1build2 [270 kB]
[33m75% [275 node-core-js 18.3 kB/270 kB 7%]                                               16.4 MB/s 1s[0m[33m75% [Waiting for headers]                                                              16.4 MB/s 1s[0m                                                                                                   Get:276 http://old-releases.ubuntu.com/ubuntu oracular/universe amd64 node-core-js-pure all 3.33.2-1build2 [250 kB]
[33m75% [276 node-core-js-pure 10.3 kB/250 kB 4%]                                          16.4 MB/s 1s[0m[33m76% [Waiting for headers]                                                              16.4 MB/s 1s[0m                                                                                                   Get:277 http://old-releases.ubuntu.com/ubuntu oracular/universe amd64 node-fs-readdir-recursive all 1.1.0+~1.1.0-1 [4552 B]
[33m76% [Waiting for headers]                                                              16.4 MB/s 1s[0m                                                                                                   Get:278 http://old-releases.ubuntu.com/ubuntu oracular/universe amd64 node-js-tokens all 8.0.0-2 [12.1 kB]
[33m76% [278 node-js-tokens 12.1 kB/12.1 kB 100%]                                          16.4 MB/s 1s[0m[33m76% [Waiting for headers]                                                              16.4 MB/s 1s[0m                                                                                                   Get:279 http://old-releases.ubuntu.com/ubuntu oracular/universe amd64 node-jsesc all 3.0.2+~3.0.1-1 [18.0 kB]
[33m76% [279 node-jsesc 17.1 kB/18.0 kB 95%]                                               16.4 MB/s 1s[0m[33m76% [Waiting for headers]                                                              16.4 MB/s 1s[0m                                                                                                   Get:280 http://old-releases.ubuntu.com/ubuntu oracular/universe amd64 node-json5 all 2.2.3+dfsg-1build1 [21.9 kB]
[33m76% [280 node-json5 11.3 kB/21.9 kB 51%]                                               16.4 MB/s 1s[0m[33m76% [Waiting for headers]                                                              16.4 MB/s 1s[0m                                                                                                   Get:281 http://old-releases.ubuntu.com/ubuntu oracular/universe amd64 node-quick-lru all 6.1.1-4 [8190 B]
[33m76% [281 node-quick-lru 8190 B/8190 B 100%]                                            16.4 MB/s 1s[0m                                                                                                   Get:282 http://old-releases.ubuntu.com/ubuntu oracular/universe amd64 node-regenerator-transform all 0.15.2+~0.10.8-1 [25.5 kB]
[33m76% [282 node-regenerator-transform 11.3 kB/25.5 kB 44%]                               16.4 MB/s 1s[0m[33m76% [Waiting for headers]                                                              16.4 MB/s 1s[0m                                                                                                   Get:283 http://old-releases.ubuntu.com/ubuntu oracular/universe amd64 node-regjsgen all 0.7.1+ds-1 [7048 B]
                                                                                                   Get:284 http://old-releases.ubuntu.com/ubuntu oracular/universe amd64 node-regjsparser all 0.9.1+ds-2 [21.6 kB]
[33m76% [284 node-regjsparser 15.8 kB/21.6 kB 73%]                                         16.4 MB/s 1s[0m[33m76% [Waiting for headers]                                                              16.4 MB/s 1s[0m                                                                                                   Get:285 http://old-releases.ubuntu.com/ubuntu oracular/universe amd64 node-unicode-canonical-property-names-ecmascript all 2.0.0-2 [4558 B]
[33m76% [285 node-unicode-canonical-property-names-ecmascript 4558 B/4558 B 100%]          16.4 MB/s 1s[0m[33m76% [Waiting for headers]                                                              16.4 MB/s 1s[0m                                                                                                   Get:286 http://old-releases.ubuntu.com/ubuntu oracular/universe amd64 node-unicode-property-aliases-ecmascript all 2.1.0+ds-1 [5316 B]
[33m76% [286 node-unicode-property-aliases-ecmascript 5316 B/5316 B 100%]                  16.4 MB/s 1s[0m[33m76% [Waiting for headers]                                                              16.4 MB/s 1s[0m                                                                                                   Get:287 http://old-releases.ubuntu.com/ubuntu oracular/universe amd64 node-unicode-match-property-ecmascript all 2.0.0-2 [4420 B]
[33m76% [287 node-unicode-match-property-ecmascript 4055 B/4420 B 92%]                     16.4 MB/s 1s[0m[33m76% [Waiting for headers]                                                              16.4 MB/s 1s[0m                                                                                                   Get:288 http://old-releases.ubuntu.com/ubuntu oracular/universe amd64 node-unicode-match-property-value-ecmascript all 2.1.0+ds-1 [7486 B]
[33m76% [288 node-unicode-match-property-value-ecmascript 7486 B/7486 B 100%]              16.4 MB/s 1s[0m                                                                                                   Get:289 http://old-releases.ubuntu.com/ubuntu oracular/universe amd64 node-regexpu-core all 5.2.2-3 [15.5 kB]
[33m76% [289 node-regexpu-core 15.5 kB/15.5 kB 100%]                                       16.4 MB/s 1s[0m                                                                                                   Get:290 http://old-releases.ubuntu.com/ubuntu oracular/universe amd64 node-source-map-support all 0.5.21+ds+~0.5.4-1 [14.2 kB]
[33m76% [290 node-source-map-support 14.2 kB/14.2 kB 100%]                                 16.4 MB/s 1s[0m                                                                                                   Get:291 http://old-releases.ubuntu.com/ubuntu oracular/universe amd64 node-to-fast-properties all 3.0.1-3 [4334 B]
[33m76% [Waiting for headers]                                                              16.4 MB/s 1s[0m                                                                                                   Get:292 http://old-releases.ubuntu.com/ubuntu oracular/universe amd64 node-v8flags all 3.2.0+~3.1.1-1 [7766 B]
[33m76% [Waiting for headers]                                                              16.4 MB/s 1s[0m                                                                                                   Get:293 http://old-releases.ubuntu.com/ubuntu oracular/universe amd64 node-babel7 all 7.20.15+ds1+~cs214.269.168-7 [623 kB]
[33m76% [293 node-babel7 12.7 kB/623 kB 2%]                                                16.4 MB/s 1s[0m[33m77% [Waiting for headers]                                                              16.4 MB/s 1s[0m                                                                                                   Get:294 http://old-releases.ubuntu.com/ubuntu oracular/universe amd64 node-is-arrayish all 0.3.2-3 [3970 B]
[33m77% [294 node-is-arrayish 3970 B/3970 B 100%]                                          16.4 MB/s 1s[0m[33m77% [Waiting for headers]                                                              16.4 MB/s 1s[0m                                                                                                   Get:295 http://old-releases.ubuntu.com/ubuntu oracular/universe amd64 node-error-ex all 1.3.2-4 [5708 B]
[33m77% [295 node-error-ex 5708 B/5708 B 100%]                                             16.4 MB/s 1s[0m                                                                                                   Get:296 http://old-releases.ubuntu.com/ubuntu oracular/universe amd64 node-json-parse-better-errors all 1.0.2+~cs3.3.1-3 [7314 B]
[33m77% [296 node-json-parse-better-errors 7314 B/7314 B 100%]                             16.4 MB/s 1s[0m[33m77% [Waiting for headers]                                                              16.4 MB/s 1s[0m                                                                                                   Get:297 http://old-releases.ubuntu.com/ubuntu oracular/universe amd64 node-parse-json all 5.2.0+~cs5.1.7-2 [7482 B]
[33m77% [297 node-parse-json 6951 B/7482 B 93%]                                            16.4 MB/s 1s[0m[33m77% [Waiting for headers]                                                              16.4 MB/s 1s[0m                                                                                                   Get:298 http://old-releases.ubuntu.com/ubuntu oracular/universe amd64 node-hosted-git-info all 6.1.1-2 [9904 B]
[33m77% [298 node-hosted-git-info 9904 B/9904 B 100%]                                      16.4 MB/s 1s[0m                                                                                                   Get:299 http://old-releases.ubuntu.com/ubuntu oracular/universe amd64 node-spdx-license-ids all 3.0.12-1 [6488 B]
[33m77% [299 node-spdx-license-ids 6488 B/6488 B 100%]                                     16.4 MB/s 1s[0m                                                                                                   Get:300 http://old-releases.ubuntu.com/ubuntu oracular/universe amd64 node-spdx-exceptions all 2.3.0-2 [3978 B]
[33m77% [Waiting for headers]                                                              16.4 MB/s 1s[0m                                                                                                   Get:301 http://old-releases.ubuntu.com/ubuntu oracular/universe amd64 node-spdx-expression-parse all 3.0.1+~3.0.1-1 [7658 B]
[33m77% [Waiting for headers]                                                              16.4 MB/s 1s[0m                                                                                                   Get:302 http://old-releases.ubuntu.com/ubuntu oracular/universe amd64 node-spdx-correct all 3.1.1-2 [5476 B]
[33m77% [Waiting for headers]                                                              16.4 MB/s 1s[0m                                                                                                   Get:303 http://old-releases.ubuntu.com/ubuntu oracular/universe amd64 node-validate-npm-package-license all 3.0.4-2 [4252 B]
[33m77% [303 node-validate-npm-package-license 4252 B/4252 B 100%]                         16.4 MB/s 1s[0m[33m77% [Connecting to old-releases.ubuntu.com (162.213.35.95)]                            16.4 MB/s 1s[0m                                                                                                   Get:304 http://old-releases.ubuntu.com/ubuntu oracular/universe amd64 node-normalize-package-data all 4.0.1+~2.4.1-1 [13.1 kB]
[33m77% [304 node-normalize-package-data 13.1 kB/13.1 kB 100%]                             16.4 MB/s 1s[0m[33m77% [Working]                                                                          16.4 MB/s 1s[0m                                                                                                   Get:305 http://old-releases.ubuntu.com/ubuntu oracular/universe amd64 node-read-pkg all 5.2.0-2 [24.5 kB]
[33m77% [305 node-read-pkg 2606 B/24.5 kB 11%]                                             16.4 MB/s 1s[0m[33m77% [Waiting for headers]                                                              16.4 MB/s 1s[0m                                                                                                   Get:306 http://old-releases.ubuntu.com/ubuntu oracular/universe amd64 node-uuid all 8.3.2+~8.3.4-1 [36.3 kB]
[33m77% [306 node-uuid 1012 B/36.3 kB 3%]                                                  16.4 MB/s 1s[0m[33m77% [Working]                                                                          16.4 MB/s 1s[0m                                                                                                   Get:307 http://old-releases.ubuntu.com/ubuntu oracular/universe amd64 node-isexe all 2.0.0+~2.0.1-5 [6078 B]
[33m77% [307 node-isexe 2095 B/6078 B 34%]                                                 16.4 MB/s 1s[0m[33m77% [Waiting for headers]                                                              16.4 MB/s 1s[0m                                                                                                   Get:308 http://old-releases.ubuntu.com/ubuntu oracular/universe amd64 node-which all 2.0.2+~cs1.3.2-3 [7154 B]
[33m77% [308 node-which 1520 B/7154 B 21%]                                                 16.4 MB/s 1s[0m[33m77% [Waiting for headers]                                                              16.4 MB/s 1s[0m                                                                                                   Get:309 http://old-releases.ubuntu.com/ubuntu oracular/universe amd64 node-is-typedarray all 1.0.0-4 [2072 B]
[33m77% [309 node-is-typedarray 2072 B/2072 B 100%]                                        16.4 MB/s 1s[0m                                                                                                   Get:310 http://old-releases.ubuntu.com/ubuntu oracular/universe amd64 node-typedarray-to-buffer all 4.0.0-2 [2242 B]
[33m77% [310 node-typedarray-to-buffer 406 B/2242 B 18%]                                   16.4 MB/s 1s[0m[33m77% [Waiting for headers]                                                              16.4 MB/s 1s[0m                                                                                                   Get:311 http://old-releases.ubuntu.com/ubuntu oracular/universe amd64 node-write-file-atomic all 4.0.2+~4.0.0-2 [8750 B]
[33m77% [311 node-write-file-atomic 771 B/8750 B 9%]                                       16.4 MB/s 1s[0m                                                                                                   Get:312 http://old-releases.ubuntu.com/ubuntu oracular/universe amd64 node-slice-ansi all 5.0.0+~cs9.0.0-5 [9044 B]
[33m77% [312 node-slice-ansi 1868 B/9044 B 21%]                                            16.4 MB/s 1s[0m[33m78% [Waiting for headers]                                                              16.4 MB/s 1s[0m                                                                                                   Get:313 http://old-releases.ubuntu.com/ubuntu oracular/universe amd64 node-ansi-regex all 5.0.1-1 [4984 B]
[33m78% [313 node-ansi-regex 1223 B/4984 B 25%]                                            16.4 MB/s 1s[0m[33m78% [Waiting for headers]                                                              16.4 MB/s 1s[0m                                                                                                   Get:314 http://old-releases.ubuntu.com/ubuntu oracular/universe amd64 node-strip-ansi all 6.0.1-2 [4128 B]
[33m78% [314 node-strip-ansi 1742 B/4128 B 42%]                                            16.4 MB/s 1s[0m[33m78% [Waiting for headers]                                                              16.4 MB/s 1s[0m                                                                                                   Get:315 http://old-releases.ubuntu.com/ubuntu oracular/universe amd64 node-clone all 2.1.2+~2.1.2-1 [9340 B]
[33m78% [315 node-clone 1669 B/9340 B 18%]                                                 16.4 MB/s 1s[0m[33m78% [Working]                                                                          16.4 MB/s 1s[0m                                                                                                   Get:316 http://old-releases.ubuntu.com/ubuntu oracular/universe amd64 node-defaults all 1.0.4+~1.0.3-1 [4394 B]
[33m78% [316 node-defaults 2607 B/4394 B 59%]                                              16.4 MB/s 1s[0m[33m78% [Working]                                                                          16.4 MB/s 1s[0m                                                                                                   Get:317 http://old-releases.ubuntu.com/ubuntu oracular/universe amd64 node-wcwidth.js all 1.0.2-2 [7204 B]
[33m78% [317 node-wcwidth.js 2607 B/7204 B 36%]                                            16.4 MB/s 1s[0m[33m78% [Waiting for headers]                                                              16.4 MB/s 1s[0m                                                                                                   Get:318 http://old-releases.ubuntu.com/ubuntu oracular/universe amd64 node-string-width all 4.2.3+~cs13.2.3-1 [11.4 kB]
[33m78% [318 node-string-width 2353 B/11.4 kB 21%]                                         16.4 MB/s 1s[0m[33m78% [Waiting for headers]                                                              16.4 MB/s 1s[0m                                                                                                   Get:319 http://old-releases.ubuntu.com/ubuntu oracular/universe amd64 node-wrap-ansi all 8.0.1+~8.0.1-3 [12.2 kB]
[33m78% [319 node-wrap-ansi 2279 B/12.2 kB 19%]                                            16.4 MB/s 1s[0m[33m78% [Waiting for headers]                                                              16.4 MB/s 1s[0m                                                                                                   Get:320 http://old-releases.ubuntu.com/ubuntu oracular/universe amd64 node-cliui all 7.0.4+repack+~cs3.1.0-4 [10.8 kB]
[33m78% [320 node-cliui 1363 B/10.8 kB 13%]                                                16.4 MB/s 1s[0m[33m78% [Waiting for headers]                                                              16.4 MB/s 1s[0m                                                                                                   Get:321 http://old-releases.ubuntu.com/ubuntu oracular/universe amd64 node-get-caller-file all 2.0.5+~cs1.1.1-4 [5774 B]
[33m78% [321 node-get-caller-file 5503 B/5774 B 95%]                                       16.4 MB/s 1s[0m[33m78% [Waiting for headers]                                                              16.4 MB/s 1s[0m                                                                                                   Get:322 http://old-releases.ubuntu.com/ubuntu oracular/universe amd64 node-require-directory all 2.1.1+~2.1.2-1 [7190 B]
[33m78% [322 node-require-directory 2607 B/7190 B 36%]                                     16.4 MB/s 1s[0m[33m78% [Waiting for headers]                                                              16.4 MB/s 1s[0m                                                                                                   Get:323 http://old-releases.ubuntu.com/ubuntu oracular/universe amd64 node-y18n all 5.0.8+~5.0.0-3 [9390 B]
[33m78% [323 node-y18n 2368 B/9390 B 25%]                                                  16.4 MB/s 1s[0m[33m78% [Waiting for headers]                                                              16.4 MB/s 1s[0m                                                                                                   Get:324 http://old-releases.ubuntu.com/ubuntu oracular/universe amd64 node-camelcase all 7.0.0-3 [6104 B]
[33m78% [324 node-camelcase 1377 B/6104 B 23%]                                             16.4 MB/s 1s[0m[33m78% [Waiting for headers]                                                              16.4 MB/s 1s[0m                                                                                                   Get:325 http://old-releases.ubuntu.com/ubuntu oracular/universe amd64 node-yargs-parser all 21.1.1+~21.0.0-4 [23.6 kB]
[33m78% [325 node-yargs-parser 775 B/23.6 kB 3%]                                           16.4 MB/s 1s[0m[33m78% [Waiting for headers]                                                              16.4 MB/s 1s[0m                                                                                                   Get:326 http://old-releases.ubuntu.com/ubuntu oracular/universe amd64 node-yargs all 16.2.0+~16.0.4-7 [123 kB]
[33m78% [326 node-yargs 5500 B/123 kB 4%]                                                  16.4 MB/s 1s[0m[33m78% [Waiting for headers]                                                              16.4 MB/s 1s[0m                                                                                                   Get:327 http://old-releases.ubuntu.com/ubuntu oracular/universe amd64 node-istanbul all 0.4.5+repack10+~cs98.25.59-2 [211 kB]
[33m78% [327 node-istanbul 2214 B/211 kB 1%]                                               16.4 MB/s 1s[0m[33m78% [Waiting for headers]                                                              16.4 MB/s 1s[0m                                                                                                   Get:328 http://old-releases.ubuntu.com/ubuntu oracular/universe amd64 node-through all 2.3.8+~cs0.0.30-1 [5496 B]
[33m78% [328 node-through 4251 B/5496 B 77%]                                               16.4 MB/s 1s[0m[33m78% [Waiting for headers]                                                              16.4 MB/s 1s[0m                                                                                                   Get:329 http://old-releases.ubuntu.com/ubuntu oracular/universe amd64 node-resumer all 0.0.0-6 [4054 B]
[33m78% [329 node-resumer 1363 B/4054 B 34%]                                               16.4 MB/s 1s[0m[33m78% [Waiting for headers]                                                              16.4 MB/s 1s[0m                                                                                                   Get:330 http://old-releases.ubuntu.com/ubuntu oracular/universe amd64 node-tape all 5.6.1+~cs8.20.19-2 [32.2 kB]
[33m78% [330 node-tape 2811 B/32.2 kB 9%]                                                  16.4 MB/s 1s[0m[33m78% [Waiting for headers]                                                              16.4 MB/s 1s[0m                                                                                                   Get:331 http://old-releases.ubuntu.com/ubuntu oracular/universe amd64 node-deep-equal all 2.2.3+~cs43.15.94-1 [39.6 kB]
[33m78% [331 node-deep-equal 4096 B/39.6 kB 10%]                                           16.4 MB/s 1s[0m[33m79% [Waiting for headers]                                                              16.4 MB/s 1s[0m                                                                                                   Get:332 http://old-releases.ubuntu.com/ubuntu oracular/universe amd64 libjs-util all 0.12.5+~1.0.10-1 [15.4 kB]
[33m79% [332 libjs-util 7658 B/15.4 kB 50%]                                                16.4 MB/s 1s[0m[33m79% [Waiting for headers]                                                              16.4 MB/s 1s[0m                                                                                                   Get:333 http://old-releases.ubuntu.com/ubuntu oracular/main amd64 libnet-http-perl all 6.23-1 [22.3 kB]
[33m79% [333 libnet-http-perl 3558 B/22.3 kB 16%]                                          16.4 MB/s 1s[0m[33m79% [Waiting for headers]                                                              16.4 MB/s 1s[0m                                                                                                   Get:334 http://old-releases.ubuntu.com/ubuntu oracular/main amd64 libtry-tiny-perl all 0.31-2 [20.8 kB]
[33m79% [334 libtry-tiny-perl 8746 B/20.8 kB 42%]                                          16.4 MB/s 1s[0m[33m79% [Waiting for headers]                                                              16.4 MB/s 1s[0m                                                                                                   Get:335 http://old-releases.ubuntu.com/ubuntu oracular/main amd64 libwww-robotrules-perl all 6.02-1 [12.6 kB]
[33m79% [335 libwww-robotrules-perl 5038 B/12.6 kB 40%]                                    16.4 MB/s 1s[0m[33m79% [Waiting for headers]                                                              16.4 MB/s 1s[0m                                                                                                   Get:336 http://old-releases.ubuntu.com/ubuntu oracular/main amd64 libwww-perl all 6.77-1 [138 kB]
[33m79% [336 libwww-perl 5792 B/138 kB 4%]                                                 16.4 MB/s 1s[0m[33m79% [Waiting for headers]                                                              16.4 MB/s 1s[0m                                                                                                   Get:337 http://old-releases.ubuntu.com/ubuntu oracular/main amd64 liblwp-protocol-https-perl all 6.14-1 [9040 B]
[33m79% [337 liblwp-protocol-https-perl 9040 B/9040 B 100%]                                16.4 MB/s 1s[0m[33m79% [Waiting for headers]                                                              16.4 MB/s 1s[0m                                                                                                   Get:338 http://old-releases.ubuntu.com/ubuntu oracular/main amd64 libnet-smtp-ssl-perl all 1.04-2 [6218 B]
[33m79% [338 libnet-smtp-ssl-perl 6218 B/6218 B 100%]                                      16.4 MB/s 1s[0m[33m79% [Waiting for headers]                                                              16.4 MB/s 1s[0m                                                                                                   Get:339 http://old-releases.ubuntu.com/ubuntu oracular/main amd64 libmailtools-perl all 2.21-3 [77.0 kB]
[33m79% [339 libmailtools-perl 8397 B/77.0 kB 11%]                                         16.4 MB/s 1s[0m[33m79% [Waiting for headers]                                                              16.4 MB/s 1s[0m                                                                                                   Get:340 http://old-releases.ubuntu.com/ubuntu oracular/main amd64 libxml-parser-perl amd64 2.47-1build3 [204 kB]
[33m79% [340 libxml-parser-perl 10.8 kB/204 kB 5%]                                         16.4 MB/s 1s[0m[33m79% [Waiting for headers]                                                              16.4 MB/s 1s[0m                                                                                                   Get:341 http://old-releases.ubuntu.com/ubuntu oracular/main amd64 libxml-twig-perl all 1:3.52-3 [158 kB]
[33m79% [341 libxml-twig-perl 12.7 kB/158 kB 8%]                                           16.4 MB/s 1s[0m[33m79% [Waiting for headers]                                                              16.4 MB/s 1s[0m                                                                                                   Get:342 http://old-releases.ubuntu.com/ubuntu oracular/main amd64 libnet-dbus-perl amd64 1.2.0-2build3 [165 kB]
[33m79% [342 libnet-dbus-perl 20.5 kB/165 kB 12%]                                          16.4 MB/s 1s[0m[33m79% [Waiting for headers]                                                              16.4 MB/s 1s[0m                                                                                                   Get:343 http://old-releases.ubuntu.com/ubuntu oracular-updates/main amd64 libssl-dev amd64 3.3.1-2ubuntu2.1 [2686 kB]
[33m79% [343 libssl-dev 24.8 kB/2686 kB 1%]                                                16.4 MB/s 1s[0m[33m81% [Waiting for headers]                                                              16.4 MB/s 1s[0m                                                                                                   Get:344 http://old-releases.ubuntu.com/ubuntu oracular/main amd64 libuv1-dev amd64 1.48.0-5 [136 kB]
[33m81% [344 libuv1-dev 39.5 kB/136 kB 29%]                                                16.4 MB/s 1s[0m[33m81% [Waiting for headers]                                                              16.4 MB/s 1s[0m                                                                                                   Get:345 http://old-releases.ubuntu.com/ubuntu oracular/universe amd64 libnode-dev amd64 20.16.0+dfsg-1ubuntu1 [524 kB]
[33m81% [345 libnode-dev 39.7 kB/524 kB 8%]                                                16.4 MB/s 1s[0m[33m81% [Waiting for headers]                                                              16.4 MB/s 1s[0m                                                                                                   Get:346 http://old-releases.ubuntu.com/ubuntu oracular/main amd64 libnotify4 amd64 0.8.3-1build2 [25.6 kB]
[33m81% [346 libnotify4 25.6 kB/25.6 kB 100%]                                              16.4 MB/s 1s[0m                                                                                                   Get:347 http://old-releases.ubuntu.com/ubuntu oracular/main amd64 libnotify-bin amd64 0.8.3-1build2 [9936 B]
[33m81% [Working]                                                                          16.4 MB/s 1s[0m                                                                                                   Get:348 http://old-releases.ubuntu.com/ubuntu oracular/main amd64 libre2-11 amd64 20240501-3build1 [166 kB]
[33m81% [348 libre2-11 64.9 kB/166 kB 39%]                                                 16.4 MB/s 1s[0m[33m82% [Waiting for headers]                                                              16.4 MB/s 1s[0m                                                                                                   Get:349 http://old-releases.ubuntu.com/ubuntu oracular/main amd64 libsm6 amd64 2:1.2.3-1build3 [15.7 kB]
[33m82% [349 libsm6 15.7 kB/15.7 kB 100%]                                                  16.4 MB/s 1s[0m                                                                                                   Get:350 http://old-releases.ubuntu.com/ubuntu oracular/main amd64 libtie-ixhash-perl all 1.23-4 [11.3 kB]
[33m82% [350 libtie-ixhash-perl 11.3 kB/11.3 kB 100%]                                      16.4 MB/s 1s[0m[33m82% [Working]                                                                          16.4 MB/s 1s[0m                                                                                                   Get:351 http://old-releases.ubuntu.com/ubuntu oracular/main amd64 libx11-protocol-perl all 0.56-9 [122 kB]
[33m82% [351 libx11-protocol-perl 15.6 kB/122 kB 13%]                                      16.4 MB/s 1s[0m[33m82% [Waiting for headers]                                                              16.4 MB/s 1s[0m                                                                                                   Get:352 http://old-releases.ubuntu.com/ubuntu oracular/main amd64 libxt6t64 amd64 1:1.2.1-1.2build1 [171 kB]
[33m82% [352 libxt6t64 42.0 kB/171 kB 25%]                                                 16.4 MB/s 1s[0m[33m82% [Waiting for headers]                                                              16.4 MB/s 1s[0m                                                                                                   Get:353 http://old-releases.ubuntu.com/ubuntu oracular/main amd64 libxmu6 amd64 2:1.1.3-3build2 [47.6 kB]
[33m82% [353 libxmu6 22.8 kB/47.6 kB 48%]                                                  16.4 MB/s 1s[0m[33m82% [Waiting for headers]                                                              16.4 MB/s 1s[0m                                                                                                   Get:354 http://old-releases.ubuntu.com/ubuntu oracular/main amd64 libxaw7 amd64 2:1.0.14-1build2 [187 kB]
[33m82% [354 libxaw7 40.4 kB/187 kB 22%]                                                   16.4 MB/s 1s[0m[33m82% [Waiting for headers]                                                              16.4 MB/s 1s[0m                                                                                                   Get:355 http://old-releases.ubuntu.com/ubuntu oracular/main amd64 libxcb-shape0 amd64 1.17.0-2 [6092 B]
[33m82% [Waiting for headers]                                                              16.4 MB/s 1s[0m                                                                                                   Get:356 http://old-releases.ubuntu.com/ubuntu oracular/main amd64 libxcomposite1 amd64 1:0.4.5-1build3 [6320 B]
[33m82% [356 libxcomposite1 6320 B/6320 B 100%]                                            16.4 MB/s 1s[0m[33m82% [Waiting for headers]                                                              16.4 MB/s 1s[0m                                                                                                   Get:357 http://old-releases.ubuntu.com/ubuntu oracular/main amd64 libxrender1 amd64 1:0.9.10-1.1build1 [19.0 kB]
[33m82% [357 libxrender1 4054 B/19.0 kB 21%]                                               16.4 MB/s 1s[0m[33m82% [Waiting for headers]                                                              16.4 MB/s 1s[0m                                                                                                   Get:358 http://old-releases.ubuntu.com/ubuntu oracular/main amd64 libxcursor1 amd64 1:1.2.2-1 [20.9 kB]
[33m82% [358 libxcursor1 16.4 kB/20.9 kB 78%]                                              16.4 MB/s 1s[0m[33m82% [Waiting for headers]                                                              16.4 MB/s 1s[0m                                                                                                   Get:359 http://old-releases.ubuntu.com/ubuntu oracular/main amd64 libxft2 amd64 2.3.6-1build1 [45.3 kB]
[33m82% [359 libxft2 44.6 kB/45.3 kB 98%]                                                  16.4 MB/s 1s[0m[33m82% [Waiting for headers]                                                              16.4 MB/s 1s[0m                                                                                                   Get:360 http://old-releases.ubuntu.com/ubuntu oracular/main amd64 libxi6 amd64 2:1.8.2-1 [32.4 kB]
[33m82% [360 libxi6 20.5 kB/32.4 kB 63%]                                                   16.4 MB/s 1s[0m[33m82% [Waiting for headers]                                                              16.4 MB/s 1s[0m                                                                                                   Get:361 http://old-releases.ubuntu.com/ubuntu oracular/main amd64 libxinerama1 amd64 2:1.1.4-3build1 [6396 B]
[33m82% [361 libxinerama1 6396 B/6396 B 100%]                                              16.4 MB/s 1s[0m[33m82% [Waiting for headers]                                                              16.4 MB/s 1s[0m                                                                                                   Get:362 http://old-releases.ubuntu.com/ubuntu oracular/main amd64 libxkbfile1 amd64 1:1.1.0-1build4 [70.0 kB]
[33m82% [362 libxkbfile1 42.4 kB/70.0 kB 61%]                                              16.4 MB/s 1s[0m[33m83% [Waiting for headers]                                                              16.4 MB/s 1s[0m                                                                                                   Get:363 http://old-releases.ubuntu.com/ubuntu oracular/main amd64 libxml-xpathengine-perl all 0.14-2 [32.6 kB]
[33m83% [363 libxml-xpathengine-perl 32.6 kB/32.6 kB 100%]                                 16.4 MB/s 1s[0m[33m83% [Waiting for headers]                                                              16.4 MB/s 1s[0m                                                                                                   Get:364 http://old-releases.ubuntu.com/ubuntu oracular/main amd64 libxrandr2 amd64 2:1.5.4-1 [19.6 kB]
[33m83% [Waiting for headers]                                                              16.4 MB/s 1s[0m                                                                                                   Get:365 http://old-releases.ubuntu.com/ubuntu oracular/main amd64 libxtst6 amd64 2:1.2.3-1.1build1 [12.6 kB]
[33m83% [365 libxtst6 0 B/12.6 kB 0%]                                                      16.4 MB/s 1s[0m[33m83% [Working]                                                                          16.4 MB/s 1s[0m                                                                                                   Get:366 http://old-releases.ubuntu.com/ubuntu oracular/main amd64 libxv1 amd64 2:1.0.11-1.1build1 [10.7 kB]
[33m83% [Waiting for headers]                                                              16.4 MB/s 1s[0m                                                                                                   Get:367 http://old-releases.ubuntu.com/ubuntu oracular/main amd64 libxxf86dga1 amd64 2:1.1.5-1build1 [11.6 kB]
[33m83% [367 libxxf86dga1 0 B/11.6 kB 0%]                                                  16.4 MB/s 1s[0m[33m83% [Working]                                                                          16.4 MB/s 1s[0m                                                                                                   Get:368 http://old-releases.ubuntu.com/ubuntu oracular/main amd64 luit amd64 2.0.20221028-1 [41.1 kB]
[33m83% [Waiting for headers]                                                              16.4 MB/s 1s[0m                                                                                                   Get:369 http://old-releases.ubuntu.com/ubuntu oracular-updates/main amd64 mesa-vulkan-drivers amd64 24.2.8-1ubuntu1~24.10.1 [14.8 MB]
[33m83% [369 mesa-vulkan-drivers 38.8 kB/14.8 MB 0%]                                       16.4 MB/s 1s[0m[33m89% [369 mesa-vulkan-drivers 10.6 MB/14.8 MB 72%]                                      16.4 MB/s 0s[0m                                                                                                   Get:370 http://old-releases.ubuntu.com/ubuntu oracular/universe amd64 node-agent-base all 7.1.1~0~2024040606-4 [11.1 kB]
                                                                                                   Get:371 http://old-releases.ubuntu.com/ubuntu oracular/universe amd64 node-ajv-keywords all 5.1.0-4 [33.1 kB]
[33m91% [371 node-ajv-keywords 33.1 kB/33.1 kB 100%]                                       16.4 MB/s 0s[0m                                                                                                   Get:372 http://old-releases.ubuntu.com/ubuntu oracular/universe amd64 node-ansi-escapes all 5.0.0+really.4.3.1-1 [9070 B]
                                                                                                   Get:373 http://old-releases.ubuntu.com/ubuntu oracular/universe amd64 node-aproba all 2.0.0-3 [5698 B]
                                                                                                   Get:374 http://old-releases.ubuntu.com/ubuntu oracular/universe amd64 node-delegates all 1.0.0-3 [4280 B]
                                                                                                   Get:375 http://old-releases.ubuntu.com/ubuntu oracular/universe amd64 node-are-we-there-yet all 3.0.1+~1.1.0-1 [9066 B]
                                                                                                   Get:376 http://old-releases.ubuntu.com/ubuntu oracular/universe amd64 node-async-each all 1.0.3-3 [4174 B]
                                                                                                   Get:377 http://old-releases.ubuntu.com/ubuntu oracular/universe amd64 node-auto-bind all 4.0.0-2 [4842 B]
[33m91% [Waiting for headers]                                                              16.4 MB/s 0s[0m                                                                                                   Get:378 http://old-releases.ubuntu.com/ubuntu oracular/universe amd64 node-babel-plugin-lodash all 3.3.4+~cs2.0.1-7 [11.3 kB]
[33m91% [Working]                                                                          16.4 MB/s 0s[0m                                                                                                   Get:379 http://old-releases.ubuntu.com/ubuntu oracular/universe amd64 node-object-visit all 1.0.1-5 [4884 B]
[33m91% [379 node-object-visit 4884 B/4884 B 100%]                                         16.4 MB/s 0s[0m                                                                                                   Get:380 http://old-releases.ubuntu.com/ubuntu oracular/universe amd64 node-map-visit all 1.0.0-4 [6214 B]
[33m91% [380 node-map-visit 6214 B/6214 B 100%]                                            16.4 MB/s 0s[0m                                                                                                   Get:381 http://old-releases.ubuntu.com/ubuntu oracular/universe amd64 node-collection-visit all 1.0.0-4 [4950 B]
[33m92% [Waiting for headers]                                                              16.4 MB/s 0s[0m                                                                                                   Get:382 http://old-releases.ubuntu.com/ubuntu oracular/universe amd64 node-get-value all 1:3.0.1-4 [5308 B]
[33m92% [Waiting for headers]                                                              16.4 MB/s 0s[0m                                                                                                   Get:383 http://old-releases.ubuntu.com/ubuntu oracular/universe amd64 node-sellside-emitter all 1.2.1-3 [4492 B]
[33m92% [383 node-sellside-emitter 4492 B/4492 B 100%]                                     16.4 MB/s 0s[0m[33m92% [Working]                                                                          16.4 MB/s 0s[0m                                                                                                   Get:384 http://old-releases.ubuntu.com/ubuntu oracular/universe amd64 node-is-primitive all 3.0.1-3 [4840 B]
[33m92% [384 node-is-primitive 4840 B/4840 B 100%]                                         16.4 MB/s 0s[0m[33m92% [Waiting for headers]                                                              16.4 MB/s 0s[0m                                                                                                   Get:385 http://old-releases.ubuntu.com/ubuntu oracular/universe amd64 node-set-value all 4.1.0+~4.0.1-2 [10.5 kB]
[33m92% [385 node-set-value 10.5 kB/10.5 kB 100%]                                          16.4 MB/s 0s[0m[33m92% [Waiting for headers]                                                              16.4 MB/s 0s[0m                                                                                                   Get:386 http://old-releases.ubuntu.com/ubuntu oracular/universe amd64 node-union-value all 2.0.1-4 [5392 B]
[33m92% [386 node-union-value 5392 B/5392 B 100%]                                          16.4 MB/s 0s[0m[33m92% [Working]                                                                          16.4 MB/s 0s[0m                                                                                                   Get:387 http://old-releases.ubuntu.com/ubuntu oracular/universe amd64 node-has-values all 2.0.1-4 [5674 B]
[33m92% [387 node-has-values 5503 B/5674 B 97%]                                            16.4 MB/s 0s[0m[33m92% [Waiting for headers]                                                              16.4 MB/s 0s[0m                                                                                                   Get:388 http://old-releases.ubuntu.com/ubuntu oracular/universe amd64 node-has-value all 2.0.2-4 [6058 B]
[33m92% [388 node-has-value 6058 B/6058 B 100%]                                            16.4 MB/s 0s[0m[33m92% [Working]                                                                          16.4 MB/s 0s[0m                                                                                                   Get:389 http://old-releases.ubuntu.com/ubuntu oracular/universe amd64 node-unset-value all 2.0.1-1 [5974 B]
[33m92% [389 node-unset-value 5974 B/5974 B 100%]                                          16.4 MB/s 0s[0m[33m92% [Waiting for headers]                                                              16.4 MB/s 0s[0m                                                                                                   Get:390 http://old-releases.ubuntu.com/ubuntu oracular/universe amd64 node-cache-base all 4.0.2-1 [11.2 kB]
[33m92% [390 node-cache-base 11.2 kB/11.2 kB 100%]                                         16.4 MB/s 0s[0m[33m92% [Waiting for headers]                                                              16.4 MB/s 0s[0m                                                                                                   Get:391 http://old-releases.ubuntu.com/ubuntu oracular/universe amd64 node-mixin-deep all 2.0.1-3 [5472 B]
[33m92% [Waiting for headers]                                                              16.4 MB/s 0s[0m                                                                                                   Get:392 http://old-releases.ubuntu.com/ubuntu oracular/universe amd64 node-pascalcase all 1.0.0-1 [5036 B]
[33m92% [Waiting for headers]                                                              16.4 MB/s 0s[0m                                                                                                   Get:393 http://old-releases.ubuntu.com/ubuntu oracular/universe amd64 node-base all 3.0.0-3 [11.8 kB]
[33m92% [393 node-base 11.8 kB/11.8 kB 100%]                                               16.4 MB/s 0s[0m[33m92% [Working]                                                                          16.4 MB/s 0s[0m                                                                                                   Get:394 http://old-releases.ubuntu.com/ubuntu oracular/universe amd64 node-base64-js all 1.5.1+dfsg+~1.3.0-2 [7236 B]
[33m92% [394 node-base64-js 7236 B/7236 B 100%]                                            16.4 MB/s 0s[0m[33m92% [Waiting for headers]                                                              16.4 MB/s 0s[0m                                                                                                   Get:395 http://old-releases.ubuntu.com/ubuntu oracular/universe amd64 node-binary-extensions all 2.2.0-2 [4488 B]
[33m92% [395 node-binary-extensions 4488 B/4488 B 100%]                                    16.4 MB/s 0s[0m[33m92% [Waiting for headers]                                                              16.4 MB/s 0s[0m                                                                                                   Get:396 http://old-releases.ubuntu.com/ubuntu oracular/universe amd64 node-builtins all 5.0.1-1 [4082 B]
[33m92% [396 node-builtins 4082 B/4082 B 100%]                                             16.4 MB/s 0s[0m[33m92% [Working]                                                                          16.4 MB/s 0s[0m                                                                                                   Get:397 http://old-releases.ubuntu.com/ubuntu oracular/universe amd64 node-chownr all 2.0.0-3 [4328 B]
[33m92% [397 node-chownr 4328 B/4328 B 100%]                                               16.4 MB/s 0s[0m[33m92% [Waiting for headers]                                                              16.4 MB/s 0s[0m                                                                                                   Get:398 http://old-releases.ubuntu.com/ubuntu oracular/universe amd64 node-iconv-lite all 0.6.3-3 [158 kB]
[33m92% [398 node-iconv-lite 35.9 kB/158 kB 23%]                                           16.4 MB/s 0s[0m[33m92% [Waiting for headers]                                                              16.4 MB/s 0s[0m                                                                                                   Get:399 http://old-releases.ubuntu.com/ubuntu oracular/universe amd64 node-encoding all 0.1.13-2 [4366 B]
[33m92% [399 node-encoding 4366 B/4366 B 100%]                                             16.4 MB/s 0s[0m[33m92% [Waiting for headers]                                                              16.4 MB/s 0s[0m                                                                                                   Get:400 http://old-releases.ubuntu.com/ubuntu oracular/universe amd64 node-jsonparse all 1.3.1-10 [8060 B]
[33m92% [Working]                                                                          16.4 MB/s 0s[0m                                                                                                   Get:401 http://old-releases.ubuntu.com/ubuntu oracular/universe amd64 node-yallist all 4.0.0+~4.0.1-1 [8322 B]
[33m92% [401 node-yallist 8322 B/8322 B 100%]                                              16.4 MB/s 0s[0m[33m92% [Working]                                                                          16.4 MB/s 0s[0m                                                                                                   Get:402 http://old-releases.ubuntu.com/ubuntu oracular/universe amd64 node-minipass all 5.0.0+~cs10.3.21-2 [44.4 kB]
[33m92% [402 node-minipass 10.9 kB/44.4 kB 24%]                                            16.4 MB/s 0s[0m[33m93% [Waiting for headers]                                                              16.4 MB/s 0s[0m                                                                                                   Get:403 http://old-releases.ubuntu.com/ubuntu oracular/universe amd64 node-iferr all 1.0.2+~1.0.2-1 [4610 B]
[33m93% [Waiting for headers]                                                              16.4 MB/s 0s[0m                                                                                                   Get:404 http://old-releases.ubuntu.com/ubuntu oracular/universe amd64 node-fs-write-stream-atomic all 1.0.10-6 [5362 B]
[33m93% [Connecting to old-releases.ubuntu.com (162.213.35.95)]                            16.4 MB/s 0s[0m                                                                                                   Get:405 http://old-releases.ubuntu.com/ubuntu oracular/universe amd64 node-run-queue all 2.0.0-3 [5086 B]
[33m93% [405 node-run-queue 5086 B/5086 B 100%]                                            16.4 MB/s 0s[0m[33m93% [Working]                                                                          16.4 MB/s 0s[0m                                                                                                   Get:406 http://old-releases.ubuntu.com/ubuntu oracular/universe amd64 node-copy-concurrently all 1.0.5-9 [7200 B]
[33m93% [406 node-copy-concurrently 7200 B/7200 B 100%]                                    16.4 MB/s 0s[0m[33m93% [Waiting for headers]                                                              16.4 MB/s 0s[0m                                                                                                   Get:407 http://old-releases.ubuntu.com/ubuntu oracular/universe amd64 node-move-concurrently all 1.0.1-5 [5182 B]
[33m93% [407 node-move-concurrently 2607 B/5182 B 50%]                                     16.4 MB/s 0s[0m[33m93% [Waiting for headers]                                                              16.4 MB/s 0s[0m                                                                                                   Get:408 http://old-releases.ubuntu.com/ubuntu oracular/universe amd64 node-promise-inflight all 1.0.1+~1.0.0-1 [4896 B]
[33m93% [408 node-promise-inflight 2607 B/4896 B 53%]                                      16.4 MB/s 0s[0m[33m93% [Waiting for headers]                                                              16.4 MB/s 0s[0m                                                                                                   Get:409 http://old-releases.ubuntu.com/ubuntu oracular/universe amd64 node-ssri all 9.0.1-3 [14.8 kB]
[33m93% [409 node-ssri 317 B/14.8 kB 2%]                                                   16.4 MB/s 0s[0m[33m93% [Waiting for headers]                                                              16.4 MB/s 0s[0m                                                                                                   Get:410 http://old-releases.ubuntu.com/ubuntu oracular/universe amd64 node-unique-filename all 1.1.1+ds-2 [3914 B]
[33m93% [410 node-unique-filename 2651 B/3914 B 68%]                                       16.4 MB/s 0s[0m                                                                                                   Get:411 http://old-releases.ubuntu.com/ubuntu oracular/universe amd64 node-cacache all 17.0.3+~cs10.3.7-2 [34.7 kB]
[33m93% [411 node-cacache 1343 B/34.7 kB 4%]                                               16.4 MB/s 0s[0m[33m93% [Working]                                                                          16.4 MB/s 0s[0m                                                                                                   Get:412 http://old-releases.ubuntu.com/ubuntu oracular/universe amd64 node-is-binary-path all 2.1.0-5 [3676 B]
[33m93% [412 node-is-binary-path 1127 B/3676 B 31%]                                        16.4 MB/s 0s[0m[33m93% [Waiting for headers]                                                              16.4 MB/s 0s[0m                                                                                                   Get:413 http://old-releases.ubuntu.com/ubuntu oracular/universe amd64 node-path-is-absolute all 2.0.0-2 [4062 B]
[33m93% [413 node-path-is-absolute 59 B/4062 B 1%]                                         16.4 MB/s 0s[0m                                                                                                   Get:414 http://old-releases.ubuntu.com/ubuntu oracular/universe amd64 node-set-immediate-shim all 2.0.0-2 [3696 B]
[33m93% [414 node-set-immediate-shim 53 B/3696 B 1%]                                       16.4 MB/s 0s[0m[33m93% [Working]                                                                          16.4 MB/s 0s[0m                                                                                                   Get:415 http://old-releases.ubuntu.com/ubuntu oracular/universe amd64 node-readdirp all 3.6.0-1 [11.8 kB]
[33m93% [415 node-readdirp 1859 B/11.8 kB 16%]                                             16.4 MB/s 0s[0m[33m93% [Working]                                                                          16.4 MB/s 0s[0m                                                                                                   Get:416 http://old-releases.ubuntu.com/ubuntu oracular/universe amd64 node-chokidar all 3.6.0-2 [32.9 kB]
[33m93% [416 node-chokidar 1401 B/32.9 kB 4%]                                              16.4 MB/s 0s[0m[33m93% [Working]                                                                          16.4 MB/s 0s[0m                                                                                                   Get:417 http://old-releases.ubuntu.com/ubuntu oracular/universe amd64 node-tslib all 2.4.1-1 [19.7 kB]
[33m93% [417 node-tslib 59 B/19.7 kB 0%]                                                   16.4 MB/s 0s[0m                                                                                                   Get:418 http://old-releases.ubuntu.com/ubuntu oracular/universe amd64 node-chrome-trace-event all 1.0.3-2 [6680 B]
[33m93% [418 node-chrome-trace-event 324 B/6680 B 5%]                                      16.4 MB/s 0s[0m[33m93% [Working]                                                                          16.4 MB/s 0s[0m                                                                                                   Get:419 http://old-releases.ubuntu.com/ubuntu oracular/universe amd64 node-ci-info all 4.0.0+~cs1.1.0-1build2 [11.2 kB]
[33m93% [419 node-ci-info 2042 B/11.2 kB 18%]                                              16.4 MB/s 0s[0m[33m93% [Working]                                                                          16.4 MB/s 0s[0m                                                                                                   Get:420 http://old-releases.ubuntu.com/ubuntu oracular/universe amd64 node-cli-boxes all 3.0.0-1build2 [4960 B]
[33m93% [420 node-cli-boxes 2145 B/4960 B 43%]                                             16.4 MB/s 0s[0m[33m93% [Working]                                                                          16.4 MB/s 0s[0m                                                                                                   Get:421 http://old-releases.ubuntu.com/ubuntu oracular/universe amd64 node-restore-cursor all 4.0.0-4 [4488 B]
[33m93% [421 node-restore-cursor 2607 B/4488 B 58%]                                        16.4 MB/s 0s[0m                                                                                                   Get:422 http://old-releases.ubuntu.com/ubuntu oracular/universe amd64 node-cli-cursor all 4.0.0-3 [8002 B]
[33m93% [422 node-cli-cursor 2607 B/8002 B 33%]                                            16.4 MB/s 0s[0m[33m93% [Working]                                                                          16.4 MB/s 0s[0m                                                                                                   Get:423 http://old-releases.ubuntu.com/ubuntu oracular/universe amd64 node-cli-truncate all 2.1.0-5 [5714 B]
[33m93% [423 node-cli-truncate 1556 B/5714 B 27%]                                          16.4 MB/s 0s[0m                                                                                                   Get:424 http://old-releases.ubuntu.com/ubuntu oracular/universe amd64 node-colors all 1.4.0-4 [12.0 kB]
[33m93% [424 node-colors 1344 B/12.0 kB 11%]                                               16.4 MB/s 0s[0m[33m93% [Working]                                                                          16.4 MB/s 0s[0m                                                                                                   Get:425 http://old-releases.ubuntu.com/ubuntu oracular/universe amd64 node-columnify all 1.6.0+~1.5.1-1 [12.7 kB]
[33m93% [425 node-columnify 670 B/12.7 kB 5%]                                              16.4 MB/s 0s[0m[33m94% [Working]                                                                          16.4 MB/s 0s[0m                                                                                                   Get:426 http://old-releases.ubuntu.com/ubuntu oracular/universe amd64 node-console-control-strings all 1.1.0-3 [5616 B]
[33m94% [426 node-console-control-strings 5503 B/5616 B 98%]                               16.4 MB/s 0s[0m                                                                                                   Get:427 http://old-releases.ubuntu.com/ubuntu oracular/universe amd64 node-growl all 1.10.5-4 [7064 B]
[33m94% [427 node-growl 2607 B/7064 B 37%]                                                 16.4 MB/s 0s[0m[33m94% [Working]                                                                          16.4 MB/s 0s[0m                                                                                                   Get:428 http://old-releases.ubuntu.com/ubuntu oracular/universe amd64 node-lcov-parse all 1.0.0+20170612git80d039574ed9-6 [5140 B]
[33m94% [428 node-lcov-parse 2494 B/5140 B 49%]                                            16.4 MB/s 0s[0m[33m94% [Working]                                                                          16.4 MB/s 0s[0m                                                                                                   Get:429 http://old-releases.ubuntu.com/ubuntu oracular/universe amd64 node-log-driver all 1.2.7+git+20180219+bba1761737-7 [5436 B]
[33m94% [429 node-log-driver 2857 B/5436 B 53%]                                            16.4 MB/s 0s[0m                                                                                                   Get:430 http://old-releases.ubuntu.com/ubuntu oracular/universe amd64 node-data-uri-to-buffer all 6.0.2~0~2024040606-4 [8590 B]
[33m94% [430 node-data-uri-to-buffer 28 B/8590 B 0%]                                       16.4 MB/s 0s[0m[33m94% [Working]                                                                          16.4 MB/s 0s[0m                                                                                                   Get:431 http://old-releases.ubuntu.com/ubuntu oracular/universe amd64 node-fetch all 3.3.2+~cs11.4.11-3 [218 kB]
[33m94% [431 node-fetch 0 B/218 kB 0%]                                                     16.4 MB/s 0s[0m                                                                                                   Get:432 http://old-releases.ubuntu.com/ubuntu oracular/universe amd64 node-coveralls all 3.1.1-2build1 [14.2 kB]
[33m94% [432 node-coveralls 2484 B/14.2 kB 17%]                                            16.4 MB/s 0s[0m[33m94% [Waiting for headers]                                                              16.4 MB/s 0s[0m                                                                                                   Get:433 http://old-releases.ubuntu.com/ubuntu oracular/universe amd64 node-css-selector-tokenizer all 0.8.0+~cs4.8.3-1 [13.2 kB]
[33m94% [433 node-css-selector-tokenizer 2462 B/13.2 kB 19%]                               16.4 MB/s 0s[0m[33m94% [Waiting for headers]                                                              16.4 MB/s 0s[0m                                                                                                   Get:434 http://old-releases.ubuntu.com/ubuntu oracular/universe amd64 node-postcss all 8.4.39+~cs9.2.29-1 [186 kB]
[33m94% [434 node-postcss 3418 B/186 kB 2%]                                                16.4 MB/s 0s[0m[33m94% [Waiting for headers]                                                              16.4 MB/s 0s[0m                                                                                                   Get:435 http://old-releases.ubuntu.com/ubuntu oracular/universe amd64 node-icss-utils all 5.1.0+~5.1.0-1 [7176 B]
[33m94% [435 node-icss-utils 5413 B/7176 B 75%]                                            16.4 MB/s 0s[0m[33m94% [Waiting for headers]                                                              16.4 MB/s 0s[0m                                                                                                   Get:436 http://old-releases.ubuntu.com/ubuntu oracular/universe amd64 node-postcss-modules-extract-imports all 3.0.0-2 [6080 B]
[33m94% [436 node-postcss-modules-extract-imports 3740 B/6080 B 62%]                       16.4 MB/s 0s[0m[33m94% [Waiting for headers]                                                              16.4 MB/s 0s[0m                                                                                                   Get:437 http://old-releases.ubuntu.com/ubuntu oracular/universe amd64 node-postcss-modules-values all 4.0.0+~4.0.0-1 [6624 B]
[33m94% [437 node-postcss-modules-values 3519 B/6624 B 53%]                                16.4 MB/s 0s[0m[33m94% [Waiting for headers]                                                              16.4 MB/s 0s[0m                                                                                                   Get:438 http://old-releases.ubuntu.com/ubuntu oracular/universe amd64 node-postcss-value-parser all 4.2.0-1 [10.6 kB]
[33m94% [438 node-postcss-value-parser 2397 B/10.6 kB 23%]                                 16.4 MB/s 0s[0m[33m94% [Waiting for headers]                                                              16.4 MB/s 0s[0m                                                                                                   Get:439 http://old-releases.ubuntu.com/ubuntu oracular/universe amd64 node-prr all 1.0.1-3 [4344 B]
[33m94% [439 node-prr 212 B/4344 B 5%]                                                     16.4 MB/s 0s[0m[33m94% [Waiting for headers]                                                              16.4 MB/s 0s[0m                                                                                                   Get:440 http://old-releases.ubuntu.com/ubuntu oracular/universe amd64 node-errno all 1.0.0-3 [7962 B]
[33m94% [440 node-errno 4267 B/7962 B 54%]                                                 16.4 MB/s 0s[0m[33m94% [Waiting for headers]                                                              16.4 MB/s 0s[0m                                                                                                   Get:441 http://old-releases.ubuntu.com/ubuntu oracular/universe amd64 node-memory-fs all 0.5.0+~0.3.3-2 [7744 B]
[33m94% [441 node-memory-fs 7744 B/7744 B 100%]                                            16.4 MB/s 0s[0m[33m94% [Waiting for headers]                                                              16.4 MB/s 0s[0m                                                                                                   Get:442 http://old-releases.ubuntu.com/ubuntu oracular/universe amd64 node-tapable all 2.2.1-3 [13.8 kB]
[33m94% [442 node-tapable 8398 B/13.8 kB 61%]                                              16.4 MB/s 0s[0m[33m94% [Waiting for headers]                                                              16.4 MB/s 0s[0m                                                                                                   Get:443 http://old-releases.ubuntu.com/ubuntu oracular/universe amd64 node-enhanced-resolve all 5.15.0-1 [36.9 kB]
[33m94% [443 node-enhanced-resolve 8398 B/36.9 kB 23%]                                     16.4 MB/s 0s[0m[33m95% [Waiting for headers]                                                              16.4 MB/s 0s[0m                                                                                                   Get:444 http://old-releases.ubuntu.com/ubuntu oracular/universe amd64 node-es-module-lexer all 1.1.0+dfsg-3 [20.7 kB]
[33m95% [444 node-es-module-lexer 14.6 kB/20.7 kB 71%]                                     16.4 MB/s 0s[0m[33m95% [Waiting for headers]                                                              16.4 MB/s 0s[0m                                                                                                   Get:445 http://old-releases.ubuntu.com/ubuntu oracular/universe amd64 node-events all 3.3.0+~3.0.0-3 [3084 B]
[33m95% [445 node-events 2328 B/3084 B 75%]                                                16.4 MB/s 0s[0m[33m95% [Waiting for headers]                                                              16.4 MB/s 0s[0m                                                                                                   Get:446 http://old-releases.ubuntu.com/ubuntu oracular/universe amd64 node-resolve-cwd all 3.0.0-2 [4216 B]
                                                                                                   Get:447 http://old-releases.ubuntu.com/ubuntu oracular/universe amd64 node-jest-debbundle all 29.6.2~ds1+~cs73.45.28-5 [55.4 kB]
[33m95% [447 node-jest-debbundle 7481 B/55.4 kB 14%]                                       16.4 MB/s 0s[0m[33m95% [Waiting for headers]                                                              16.4 MB/s 0s[0m                                                                                                   Get:448 http://old-releases.ubuntu.com/ubuntu oracular/universe amd64 node-interpret all 2.2.0-3 [6946 B]
[33m95% [Waiting for headers]                                                              16.4 MB/s 0s[0m                                                                                                   Get:449 http://old-releases.ubuntu.com/ubuntu oracular/universe amd64 node-merge-stream all 2.0.0+~1.1.2-2 [5178 B]
[33m95% [449 node-merge-stream 1164 B/5178 B 22%]                                          16.4 MB/s 0s[0m[33m95% [Waiting for headers]                                                              16.4 MB/s 0s[0m                                                                                                   Get:450 http://old-releases.ubuntu.com/ubuntu oracular/universe amd64 node-jest-worker all 29.6.2~ds1+~cs73.45.28-5 [42.4 kB]
[33m95% [450 node-jest-worker 7280 B/42.4 kB 17%]                                          16.4 MB/s 0s[0m[33m95% [Waiting for headers]                                                              16.4 MB/s 0s[0m                                                                                                   Get:451 http://old-releases.ubuntu.com/ubuntu oracular/universe amd64 node-loader-runner all 4.3.0-1 [7742 B]
[33m95% [451 node-loader-runner 7742 B/7742 B 100%]                                        6882 kB/s 0s[0m[33m95% [Working]                                                                          6882 kB/s 0s[0m                                                                                                   Get:452 http://old-releases.ubuntu.com/ubuntu oracular/universe amd64 node-mime all 3.0.0+dfsg+~cs6.97.2-1 [37.8 kB]
[33m95% [452 node-mime 8398 B/37.8 kB 22%]                                                 6882 kB/s 0s[0m[33m95% [Waiting for headers]                                                              6882 kB/s 0s[0m                                                                                                   Get:453 http://old-releases.ubuntu.com/ubuntu oracular/universe amd64 node-mime-types all 2.1.35-2 [6818 B]
[33m95% [453 node-mime-types 6541 B/6818 B 96%]                                            6882 kB/s 0s[0m[33m95% [Waiting for headers]                                                              6882 kB/s 0s[0m                                                                                                   Get:454 http://old-releases.ubuntu.com/ubuntu oracular/universe amd64 node-rechoir all 0.8.0+~0.6.1-2 [6382 B]
[33m95% [Waiting for headers]                                                              6882 kB/s 0s[0m                                                                                                   Get:455 http://old-releases.ubuntu.com/ubuntu oracular/universe amd64 node-schema-utils all 4.2.0~ds-3build3 [19.2 kB]
[33m95% [455 node-schema-utils 10.1 kB/19.2 kB 53%]                                        6882 kB/s 0s[0m[33m95% [Waiting for headers]                                                              6882 kB/s 0s[0m                                                                                                   Get:456 http://old-releases.ubuntu.com/ubuntu oracular/universe amd64 node-randombytes all 2.1.0+~2.0.0-2 [4812 B]
[33m95% [456 node-randombytes 4812 B/4812 B 100%]                                          6882 kB/s 0s[0m[33m95% [Working]                                                                          6882 kB/s 0s[0m                                                                                                   Get:457 http://old-releases.ubuntu.com/ubuntu oracular/universe amd64 node-serialize-javascript all 6.0.1-1 [13.2 kB]
[33m95% [457 node-serialize-javascript 12.7 kB/13.2 kB 97%]                                6882 kB/s 0s[0m[33m95% [Waiting for headers]                                                              6882 kB/s 0s[0m                                                                                                   Get:458 http://old-releases.ubuntu.com/ubuntu oracular/universe amd64 node-watchpack all 2.4.0+~cs2.8.1-1 [20.7 kB]
[33m95% [458 node-watchpack 8398 B/20.7 kB 41%]                                            6882 kB/s 0s[0m[33m95% [Waiting for headers]                                                              6882 kB/s 0s[0m                                                                                                   Get:459 http://old-releases.ubuntu.com/ubuntu oracular/universe amd64 node-webassemblyjs all 1.11.4+dfsg+~cs10.11.17-2 [143 kB]
[33m95% [459 node-webassemblyjs 7688 B/143 kB 5%]                                          6882 kB/s 0s[0m[33m95% [Waiting for headers]                                                              6882 kB/s 0s[0m                                                                                                   Get:460 http://old-releases.ubuntu.com/ubuntu oracular/universe amd64 node-source-list-map all 2.0.1+dfsg+~0.1.2-1 [10.3 kB]
[33m95% [Waiting for headers]                                                              6882 kB/s 0s[0m                                                                                                   Get:461 http://old-releases.ubuntu.com/ubuntu oracular/universe amd64 node-webpack-sources all 3.2.3+~3.2.0-2 [23.8 kB]
[33m95% [461 node-webpack-sources 17.1 kB/23.8 kB 72%]                                     6882 kB/s 0s[0m[33m95% [Waiting for headers]                                                              6882 kB/s 0s[0m                                                                                                   Get:462 http://old-releases.ubuntu.com/ubuntu oracular/universe amd64 node-terser all 5.31.3-1 [211 kB]
[33m95% [462 node-terser 8396 B/211 kB 4%]                                                 6882 kB/s 0s[0m[33m96% [Waiting for headers]                                                              6882 kB/s 0s[0m                                                                                                   Get:463 http://old-releases.ubuntu.com/ubuntu oracular/universe amd64 terser all 5.31.3-1 [4256 B]
[33m96% [Waiting for headers]                                                              6882 kB/s 0s[0m                                                                                                   Get:464 http://old-releases.ubuntu.com/ubuntu oracular/universe amd64 node-get-stream all 8.0.1-11 [11.3 kB]
[33m96% [464 node-get-stream 8398 B/11.3 kB 74%]                                           6882 kB/s 0s[0m[33m96% [Waiting for headers]                                                              6882 kB/s 0s[0m                                                                                                   Get:465 http://old-releases.ubuntu.com/ubuntu oracular/universe amd64 node-mimic-fn all 4.0.0-5 [5536 B]
[33m96% [465 node-mimic-fn 5499 B/5536 B 99%]                                              6882 kB/s 0s[0m[33m96% [Waiting for headers]                                                              6882 kB/s 0s[0m                                                                                                   Get:466 http://old-releases.ubuntu.com/ubuntu oracular/universe amd64 node-strip-eof all 3.0.0-5 [4718 B]
[33m96% [Working]                                                                          6882 kB/s 0s[0m                                                                                                   Get:467 http://old-releases.ubuntu.com/ubuntu oracular/universe amd64 node-execa all 8.0.1+dfsg1+~cs12.0.0-1build2 [44.2 kB]
[33m96% [467 node-execa 17.1 kB/44.2 kB 39%]                                               6882 kB/s 0s[0m[33m96% [Waiting for headers]                                                              6882 kB/s 0s[0m                                                                                                   Get:468 http://old-releases.ubuntu.com/ubuntu oracular/universe amd64 node-envinfo all 7.11.0+~cs14.3.0-3 [33.1 kB]
[33m96% [468 node-envinfo 7338 B/33.1 kB 22%]                                              6882 kB/s 0s[0m[33m96% [Waiting for headers]                                                              6882 kB/s 0s[0m                                                                                                   Get:469 http://old-releases.ubuntu.com/ubuntu oracular/universe amd64 webpack all 5.76.1+dfsg2+~cs10.8.15-3 [681 kB]
[33m96% [469 webpack 8672 B/681 kB 1%]                                                     6882 kB/s 0s[0m[33m96% [Waiting for headers]                                                              6882 kB/s 0s[0m                                                                                                   Get:470 http://old-releases.ubuntu.com/ubuntu oracular/universe amd64 node-css-loader all 6.8.1+~cs14.0.17-1 [64.0 kB]
[33m96% [470 node-css-loader 16.9 kB/64.0 kB 26%]                                          6882 kB/s 0s[0m[33m96% [Waiting for headers]                                                              6882 kB/s 0s[0m                                                                                                   Get:471 http://old-releases.ubuntu.com/ubuntu oracular/universe amd64 node-mimic-response all 3.1.0-8 [5500 B]
[33m96% [Waiting for headers]                                                              6882 kB/s 0s[0m                                                                                                   Get:472 http://old-releases.ubuntu.com/ubuntu oracular/universe amd64 node-decompress-response all 6.0.0-3 [4684 B]
[33m96% [Waiting for headers]                                                              6882 kB/s 0s[0m                                                                                                   Get:473 http://old-releases.ubuntu.com/ubuntu oracular/universe amd64 node-diff all 5.0.0~dfsg+~5.0.1-4 [76.7 kB]
[33m96% [473 node-diff 1193 B/76.7 kB 2%]                                                  6882 kB/s 0s[0m[33m97% [Waiting for headers]                                                              6882 kB/s 0s[0m                                                                                                   Get:474 http://old-releases.ubuntu.com/ubuntu oracular/universe amd64 node-err-code all 2.0.3+dfsg-3 [4918 B]
[33m97% [Waiting for headers]                                                              6882 kB/s 0s[0m                                                                                                   Get:475 http://old-releases.ubuntu.com/ubuntu oracular/universe amd64 node-time-stamp all 2.2.0-2 [6012 B]
                                                                                                   Get:476 http://old-releases.ubuntu.com/ubuntu oracular/universe amd64 node-fancy-log all 1.3.3+~cs1.3.1-2 [8102 B]
[33m97% [476 node-fancy-log 8102 B/8102 B 100%]                                            6882 kB/s 0s[0m[33m97% [Waiting for headers]                                                              6882 kB/s 0s[0m                                                                                                   Get:477 http://old-releases.ubuntu.com/ubuntu oracular/universe amd64 node-has-unicode all 2.0.1-5 [3962 B]
[33m97% [477 node-has-unicode 3962 B/3962 B 100%]                                          6882 kB/s 0s[0m[33m97% [Waiting for headers]                                                              6882 kB/s 0s[0m                                                                                                   Get:478 http://old-releases.ubuntu.com/ubuntu oracular/universe amd64 node-wide-align all 1.1.3-4 [4228 B]
[33m97% [Waiting for headers]                                                              6882 kB/s 0s[0m                                                                                                   Get:479 http://old-releases.ubuntu.com/ubuntu oracular/universe amd64 node-gauge all 4.0.4-2 [16.1 kB]
[33m97% [479 node-gauge 4054 B/16.1 kB 25%]                                                6882 kB/s 0s[0m[33m97% [Waiting for headers]                                                              6882 kB/s 0s[0m                                                                                                   Get:480 http://old-releases.ubuntu.com/ubuntu oracular/universe amd64 node-lowercase-keys all 2.0.0-2 [3754 B]
[33m97% [480 node-lowercase-keys 3754 B/3754 B 100%]                                       6882 kB/s 0s[0m[33m97% [Waiting for headers]                                                              6882 kB/s 0s[0m                                                                                                   Get:481 http://old-releases.ubuntu.com/ubuntu oracular/universe amd64 node-json-buffer all 3.0.1+~3.0.0-1 [4554 B]
[33m97% [481 node-json-buffer 4554 B/4554 B 100%]                                          6882 kB/s 0s[0m[33m97% [Waiting for headers]                                                              6882 kB/s 0s[0m                                                                                                   Get:482 http://old-releases.ubuntu.com/ubuntu oracular/universe amd64 node-p-cancelable all 2.1.1-1 [7358 B]
[33m97% [482 node-p-cancelable 7358 B/7358 B 100%]                                         6882 kB/s 0s[0m[33m97% [Waiting for headers]                                                              6882 kB/s 0s[0m                                                                                                   Get:483 http://old-releases.ubuntu.com/ubuntu oracular/universe amd64 node-got all 11.8.5+~cs58.13.36-3 [122 kB]
[33m97% [483 node-got 27.2 kB/122 kB 22%]                                                  6882 kB/s 0s[0m[33m97% [Waiting for headers]                                                              6882 kB/s 0s[0m                                                                                                   Get:484 http://old-releases.ubuntu.com/ubuntu oracular/universe amd64 node-http-proxy-agent all 7.0.2~0~2024040606-4 [8490 B]
                                                                                                   Get:485 http://old-releases.ubuntu.com/ubuntu oracular/universe amd64 node-https-proxy-agent all 7.0.4~0~2024040606-4 [11.2 kB]
[33m97% [485 node-https-proxy-agent 11.2 kB/11.2 kB 100%]                                  6882 kB/s 0s[0m                                                                                                   Get:486 http://old-releases.ubuntu.com/ubuntu oracular/universe amd64 node-ieee754 all 1.2.1-3 [5340 B]
[33m97% [Waiting for headers]                                                              6882 kB/s 0s[0m                                                                                                   Get:487 http://old-releases.ubuntu.com/ubuntu oracular/universe amd64 node-ip all 2.0.1+~1.1.3-1 [8622 B]
[33m97% [487 node-ip 8622 B/8622 B 100%]                                                   6882 kB/s 0s[0m[33m97% [Waiting for headers]                                                              6882 kB/s 0s[0m                                                                                                   Get:488 http://old-releases.ubuntu.com/ubuntu oracular/universe amd64 node-ip-regex all 4.3.0+~4.1.1-1 [5254 B]
[33m97% [488 node-ip-regex 5254 B/5254 B 100%]                                             6882 kB/s 0s[0m[33m97% [Working]                                                                          6882 kB/s 0s[0m                                                                                                   Get:489 http://old-releases.ubuntu.com/ubuntu oracular/universe amd64 node-read-package-json all 5.0.2+~2.0.0-2 [10.4 kB]
[33m97% [489 node-read-package-json 10.4 kB/10.4 kB 100%]                                  6882 kB/s 0s[0m[33m97% [Waiting for headers]                                                              6882 kB/s 0s[0m                                                                                                   Get:490 http://old-releases.ubuntu.com/ubuntu oracular/universe amd64 node-npm-bundled all 2.0.1-2 [5924 B]
[33m97% [490 node-npm-bundled 5924 B/5924 B 100%]                                          6882 kB/s 0s[0m[33m97% [Waiting for headers]                                                              6882 kB/s 0s[0m                                                                                                   Get:491 http://old-releases.ubuntu.com/ubuntu oracular/universe amd64 node-osenv all 0.1.5+~0.1.1-1 [5972 B]
[33m97% [Working]                                                                          6882 kB/s 0s[0m                                                                                                   Get:492 http://old-releases.ubuntu.com/ubuntu oracular/universe amd64 node-validate-npm-package-name all 5.0.0+~4.0.0-1 [6492 B]
[33m97% [492 node-validate-npm-package-name 6492 B/6492 B 100%]                            6882 kB/s 0s[0m[33m97% [Waiting for headers]                                                              6882 kB/s 0s[0m                                                                                                   Get:493 http://old-releases.ubuntu.com/ubuntu oracular/universe amd64 node-npm-package-arg all 10.0.0+~3.0.0-2 [9658 B]
[33m97% [493 node-npm-package-arg 6951 B/9658 B 72%]                                       6882 kB/s 0s[0m[33m97% [Waiting for headers]                                                              6882 kB/s 0s[0m                                                                                                   Get:494 http://old-releases.ubuntu.com/ubuntu oracular/main amd64 xdg-utils all 1.2.1-0ubuntu1 [67.5 kB]
[33m97% [494 xdg-utils 27.2 kB/67.5 kB 40%]                                                6882 kB/s 0s[0m[33m98% [Waiting for headers]                                                              6882 kB/s 0s[0m                                                                                                   Get:495 http://old-releases.ubuntu.com/ubuntu oracular/universe amd64 node-opener all 1.5.2+~1.4.0-1 [6000 B]
                                                                                                   Get:496 http://old-releases.ubuntu.com/ubuntu oracular/universe amd64 node-retry all 0.13.1.+~cs2.19.16-1 [14.6 kB]
[33m98% [496 node-retry 14.6 kB/14.6 kB 100%]                                              6882 kB/s 0s[0m[33m98% [Waiting for headers]                                                              6882 kB/s 0s[0m                                                                                                   Get:497 http://old-releases.ubuntu.com/ubuntu oracular/universe amd64 node-promise-retry all 2.0.1-4 [5040 B]
[33m98% [497 node-promise-retry 5040 B/5040 B 100%]                                        6882 kB/s 0s[0m[33m98% [Waiting for headers]                                                              6882 kB/s 0s[0m                                                                                                   Get:498 http://old-releases.ubuntu.com/ubuntu oracular/universe amd64 node-mute-stream all 0.0.8+~0.0.1-3 [6282 B]
[33m98% [498 node-mute-stream 6282 B/6282 B 100%]                                          6882 kB/s 0s[0m[33m98% [Waiting for headers]                                                              6882 kB/s 0s[0m                                                                                                   Get:499 http://old-releases.ubuntu.com/ubuntu oracular/universe amd64 node-read all 1.0.7-5 [5426 B]
[33m98% [Waiting for headers]                                                              6882 kB/s 0s[0m                                                                                                   Get:500 http://old-releases.ubuntu.com/ubuntu oracular/universe amd64 node-promzard all 0.3.0-2 [6888 B]
[33m98% [500 node-promzard 6888 B/6888 B 100%]                                             6882 kB/s 0s[0m[33m98% [Waiting for headers]                                                              6882 kB/s 0s[0m                                                                                                   Get:501 http://old-releases.ubuntu.com/ubuntu oracular/universe amd64 node-re2 amd64 1.20.12+~cs2.13.13-1 [49.2 kB]
[33m98% [501 node-re2 31.6 kB/49.2 kB 64%]                                                 6882 kB/s 0s[0m[33m98% [Waiting for headers]                                                              6882 kB/s 0s[0m                                                                                                   Get:502 http://old-releases.ubuntu.com/ubuntu oracular/universe amd64 node-require-from-string all 2.0.2+~1.2.1-1 [4464 B]
                                                                                                   Get:503 http://old-releases.ubuntu.com/ubuntu oracular/universe amd64 node-set-blocking all 2.0.0-2 [3766 B]
[33m98% [Waiting for headers]                                                              6882 kB/s 0s[0m                                                                                                   Get:504 http://old-releases.ubuntu.com/ubuntu oracular/universe amd64 node-shell-quote all 1.7.4+~1.7.1-1 [7740 B]
[33m98% [Waiting for headers]                                                              6882 kB/s 0s[0m                                                                                                   Get:505 http://old-releases.ubuntu.com/ubuntu oracular/universe amd64 node-stack-utils all 2.0.6+~2.0.1-1 [9430 B]
[33m98% [505 node-stack-utils 9430 B/9430 B 100%]                                          6882 kB/s 0s[0m[33m98% [Connecting to old-releases.ubuntu.com (162.213.35.95)]                            6882 kB/s 0s[0m                                                                                                   Get:506 http://old-releases.ubuntu.com/ubuntu oracular/universe amd64 node-yaml all 2.3.4+~cs0.4.0-1 [125 kB]
[33m98% [506 node-yaml 14.2 kB/125 kB 11%]                                                 6882 kB/s 0s[0m[33m98% [Working]                                                                          6882 kB/s 0s[0m                                                                                                   Get:507 http://old-releases.ubuntu.com/ubuntu oracular/universe amd64 node-tap-parser all 13.0.1+~cs4.1.3-2 [47.5 kB]
[33m98% [507 node-tap-parser 2606 B/47.5 kB 5%]                                            6882 kB/s 0s[0m[33m98% [Waiting for headers]                                                              6882 kB/s 0s[0m                                                                                                   Get:508 http://old-releases.ubuntu.com/ubuntu oracular/universe amd64 node-tap-mocha-reporter all 5.0.3+~2.0.2-3 [39.4 kB]
[33m98% [508 node-tap-mocha-reporter 1166 B/39.4 kB 3%]                                    6882 kB/s 0s[0m[33m98% [Waiting for headers]                                                              6882 kB/s 0s[0m                                                                                                   Get:509 http://old-releases.ubuntu.com/ubuntu oracular/universe amd64 node-text-table all 0.2.0-4 [4762 B]
[33m98% [509 node-text-table 527 B/4762 B 11%]                                             6882 kB/s 0s[0m[33m98% [Waiting for headers]                                                              6882 kB/s 0s[0m                                                                                                   Get:510 http://old-releases.ubuntu.com/ubuntu oracular/universe amd64 node-widest-line all 3.1.0-2 [4086 B]
[33m98% [510 node-widest-line 1269 B/4086 B 31%]                                           6882 kB/s 0s[0m[33m98% [Waiting for headers]                                                              6882 kB/s 0s[0m                                                                                                   Get:511 http://old-releases.ubuntu.com/ubuntu oracular/main amd64 libglvnd0 amd64 1.7.0-1build1 [69.6 kB]
[33m98% [511 libglvnd0 2684 B/69.6 kB 4%]                                                  6882 kB/s 0s[0m[33m98% [Waiting for headers]                                                              6882 kB/s 0s[0m                                                                                                   Get:512 http://old-releases.ubuntu.com/ubuntu oracular/main amd64 libglx0 amd64 1.7.0-1build1 [38.6 kB]
[33m98% [512 libglx0 1980 B/38.6 kB 5%]                                                    6882 kB/s 0s[0m[33m98% [Waiting for headers]                                                              6882 kB/s 0s[0m                                                                                                   Get:513 http://old-releases.ubuntu.com/ubuntu oracular/main amd64 libgl1 amd64 1.7.0-1build1 [102 kB]
[33m98% [513 libgl1 2606 B/102 kB 3%]                                                      6882 kB/s 0s[0m                                                                                                   Get:514 http://old-releases.ubuntu.com/ubuntu oracular/main amd64 x11-utils amd64 7.7+7 [190 kB]
[33m99% [514 x11-utils 4294 B/190 kB 2%]                                                   6882 kB/s 0s[0m[33m99% [Waiting for headers]                                                              6882 kB/s 0s[0m                                                                                                   Get:515 http://old-releases.ubuntu.com/ubuntu oracular/main amd64 x11-xserver-utils amd64 7.7+10build2 [169 kB]
[33m99% [515 x11-xserver-utils 7658 B/169 kB 5%]                                           6882 kB/s 0s[0m[33m99% [Waiting for headers]                                                              6882 kB/s 0s[0m                                                                                                   Get:516 http://old-releases.ubuntu.com/ubuntu oracular/main amd64 libegl1 amd64 1.7.0-1build1 [28.7 kB]
[33m99% [516 libegl1 5470 B/28.7 kB 19%]                                                   6882 kB/s 0s[0m[33m99% [Waiting for headers]                                                              6882 kB/s 0s[0m                                                                                                   Get:517 http://old-releases.ubuntu.com/ubuntu oracular/main amd64 libgles2 amd64 1.7.0-1build1 [17.1 kB]
[33m99% [517 libgles2 1126 B/17.1 kB 7%]                                                   6882 kB/s 0s[0m[33m99% [Waiting for headers]                                                              6882 kB/s 0s[0m                                                                                                   Get:518 http://old-releases.ubuntu.com/ubuntu oracular/universe amd64 zutty amd64 0.16.0.20240607+dfsg1-1 [188 kB]
[33m99% [518 zutty 666 B/188 kB 0%]                                                        6882 kB/s 0s[0m[33m99% [Waiting for headers]                                                              6882 kB/s 0s[0m                                                                                                   Get:519 http://old-releases.ubuntu.com/ubuntu oracular/main amd64 libauthen-sasl-perl all 2.1700-1 [42.9 kB]
[33m99% [519 libauthen-sasl-perl 3980 B/42.9 kB 9%]                                        6882 kB/s 0s[0m[33m99% [Waiting for headers]                                                              6882 kB/s 0s[0m                                                                                                   Get:520 http://old-releases.ubuntu.com/ubuntu oracular/universe amd64 node-cli-table all 0.3.11+~cs0.13.4-3 [23.2 kB]
[33m99% [520 node-cli-table 5284 B/23.2 kB 23%]                                            6882 kB/s 0s[0m[33m99% [Waiting for headers]                                                              6882 kB/s 0s[0m                                                                                                   Get:521 http://old-releases.ubuntu.com/ubuntu oracular/universe amd64 node-depd all 2.0.0-2 [10.5 kB]
[33m99% [521 node-depd 2080 B/10.5 kB 20%]                                                 6882 kB/s 0s[0m[33m99% [Waiting for headers]                                                              6882 kB/s 0s[0m                                                                                                   Get:522 http://old-releases.ubuntu.com/ubuntu oracular/universe amd64 node-npmlog all 7.0.1+~4.1.4-1 [9826 B]
[33m99% [522 node-npmlog 3473 B/9826 B 35%]                                                6882 kB/s 0s[0m[33m99% [Waiting for headers]                                                              6882 kB/s 0s[0m                                                                                                   Get:523 http://old-releases.ubuntu.com/ubuntu oracular/universe amd64 node-tar all 6.2.1+~cs7.0.8-1 [51.3 kB]
[33m99% [523 node-tar 3493 B/51.3 kB 7%]                                                   6882 kB/s 0s[0m[33m99% [Waiting for headers]                                                              6882 kB/s 0s[0m                                                                                                   Get:524 http://old-releases.ubuntu.com/ubuntu oracular/universe amd64 node-gyp all 9.3.0-3 [36.1 kB]
[33m99% [524 node-gyp 12.2 kB/36.1 kB 34%]                                                 6882 kB/s 0s[0m[33m99% [Waiting for headers]                                                              6882 kB/s 0s[0m                                                                                                   Get:525 http://old-releases.ubuntu.com/ubuntu oracular/universe amd64 node-ini all 3.0.1-2 [6480 B]
                                                                                                   Get:526 http://old-releases.ubuntu.com/ubuntu oracular/universe amd64 node-negotiator all 0.6.3+~0.6.1-1 [10.1 kB]
[33m99% [526 node-negotiator 10.1 kB/10.1 kB 100%]                                         6882 kB/s 0s[0m                                                                                                   Get:527 http://old-releases.ubuntu.com/ubuntu oracular/universe amd64 node-ws all 8.18.0+~cs13.7.11-1 [54.5 kB]
[33m99% [527 node-ws 24.2 kB/54.5 kB 45%]                                                  6882 kB/s 0s[0m[33m100% [Waiting for headers]                                                             6882 kB/s 0s[0m                                                                                                   Get:528 http://old-releases.ubuntu.com/ubuntu oracular/universe amd64 node-tap all 16.3.7+ds1+~cs50.9.19-7 [105 kB]
[33m100% [528 node-tap 17.1 kB/105 kB 16%]                                                 6882 kB/s 0s[0m[33m100% [Waiting for headers]                                                             6882 kB/s 0s[0m                                                                                                   Get:529 http://old-releases.ubuntu.com/ubuntu oracular/universe amd64 npm all 9.2.0~ds1-3 [631 kB]
[33m100% [529 npm 16.3 kB/631 kB 3%]                                                       6882 kB/s 0s[0m[33m100% [Working]                                                                         6882 kB/s 0s[0m                                                                                                   Fetched 145 MB in 14s (10.5 MB/s)
Extracting templates from packages: 5%Extracting templates from packages: 11%Extracting templates from packages: 17%Extracting templates from packages: 22%Extracting templates from packages: 28%Extracting templates from packages: 34%Extracting templates from packages: 39%Extracting templates from packages: 45%Extracting templates from packages: 51%Extracting templates from packages: 56%Extracting templates from packages: 62%Extracting templates from packages: 68%Extracting templates from packages: 73%Extracting templates from packages: 79%Extracting templates from packages: 85%Extracting templates from packages: 90%Extracting templates from packages: 96%Extracting templates from packages: 100%

7[0;49r8[1ASelecting previously unselected package libisl23:amd64.
(Reading database ... (Reading database ... 5%(Reading database ... 10%(Reading database ... 15%(Reading database ... 20%(Reading database ... 25%(Reading database ... 30%(Reading database ... 35%(Reading database ... 40%(Reading database ... 45%(Reading database ... 50%(Reading database ... 55%(Reading database ... 60%(Reading database ... 65%(Reading database ... 70%(Reading database ... 75%(Reading database ... 80%(Reading database ... 85%(Reading database ... 90%(Reading database ... 95%(Reading database ... 100%(Reading database ... 115278 files and directories currently installed.)
Preparing to unpack .../000-libisl23_0.27-1_amd64.deb ...
7[50;0f[42m[30mProgress: [  0%][49m[39m [                                                                              ] 8Unpacking libisl23:amd64 (0.27-1) ...
Selecting previously unselected package libmpc3:amd64.
Preparing to unpack .../001-libmpc3_1.3.1-1build2_amd64.deb ...
Unpacking libmpc3:amd64 (1.3.1-1build2) ...
Selecting previously unselected package cpp-14-x86-64-linux-gnu.
Preparing to unpack .../002-cpp-14-x86-64-linux-gnu_14.2.0-4ubuntu2_amd64.deb ...
Unpacking cpp-14-x86-64-linux-gnu (14.2.0-4ubuntu2) ...
Selecting previously unselected package cpp-14.
Preparing to unpack .../003-cpp-14_14.2.0-4ubuntu2_amd64.deb ...
Unpacking cpp-14 (14.2.0-4ubuntu2) ...
Selecting previously unselected package cpp-x86-64-linux-gnu.
Preparing to unpack .../004-cpp-x86-64-linux-gnu_4%3a14.1.0-2ubuntu1_amd64.deb ...
Unpacking cpp-x86-64-linux-gnu (4:14.1.0-2ubuntu1) ...
Selecting previously unselected package cpp.
Preparing to unpack .../005-cpp_4%3a14.1.0-2ubuntu1_amd64.deb ...
Unpacking cpp (4:14.1.0-2ubuntu1) ...
Selecting previously unselected package libcc1-0:amd64.
Preparing to unpack .../006-libcc1-0_14.2.0-4ubuntu2_amd64.deb ...
Unpacking libcc1-0:amd64 (14.2.0-4ubuntu2) ...
Selecting previously unselected package libitm1:amd64.
Preparing to unpack .../007-libitm1_14.2.0-4ubuntu2_amd64.deb ...
Unpacking libitm1:amd64 (14.2.0-4ubuntu2) ...
Selecting previously unselected package libasan8:amd64.
Preparing to unpack .../008-libasan8_14.2.0-4ubuntu2_amd64.deb ...
Unpacking libasan8:amd64 (14.2.0-4ubuntu2) ...
Selecting previously unselected package liblsan0:amd64.
Preparing to unpack .../009-liblsan0_14.2.0-4ubuntu2_amd64.deb ...
Unpacking liblsan0:amd64 (14.2.0-4ubuntu2) ...
Selecting previously unselected package libtsan2:amd64.
Preparing to unpack .../010-libtsan2_14.2.0-4ubuntu2_amd64.deb ...
Unpacking libtsan2:amd64 (14.2.0-4ubuntu2) ...
7[50;0f[42m[30mProgress: [  1%][49m[39m [▊                                                                             ] 8Selecting previously unselected package libubsan1:amd64.
Preparing to unpack .../011-libubsan1_14.2.0-4ubuntu2_amd64.deb ...
Unpacking libubsan1:amd64 (14.2.0-4ubuntu2) ...
Selecting previously unselected package libhwasan0:amd64.
Preparing to unpack .../012-libhwasan0_14.2.0-4ubuntu2_amd64.deb ...
Unpacking libhwasan0:amd64 (14.2.0-4ubuntu2) ...
Selecting previously unselected package libquadmath0:amd64.
Preparing to unpack .../013-libquadmath0_14.2.0-4ubuntu2_amd64.deb ...
Unpacking libquadmath0:amd64 (14.2.0-4ubuntu2) ...
Selecting previously unselected package libgcc-14-dev:amd64.
Preparing to unpack .../014-libgcc-14-dev_14.2.0-4ubuntu2_amd64.deb ...
Unpacking libgcc-14-dev:amd64 (14.2.0-4ubuntu2) ...
Selecting previously unselected package gcc-14-x86-64-linux-gnu.
Preparing to unpack .../015-gcc-14-x86-64-linux-gnu_14.2.0-4ubuntu2_amd64.deb ...
Unpacking gcc-14-x86-64-linux-gnu (14.2.0-4ubuntu2) ...
Selecting previously unselected package gcc-14.
Preparing to unpack .../016-gcc-14_14.2.0-4ubuntu2_amd64.deb ...
Unpacking gcc-14 (14.2.0-4ubuntu2) ...
Selecting previously unselected package gcc-x86-64-linux-gnu.
Preparing to unpack .../017-gcc-x86-64-linux-gnu_4%3a14.1.0-2ubuntu1_amd64.deb ...
Unpacking gcc-x86-64-linux-gnu (4:14.1.0-2ubuntu1) ...
Selecting previously unselected package gcc.
Preparing to unpack .../018-gcc_4%3a14.1.0-2ubuntu1_amd64.deb ...
Unpacking gcc (4:14.1.0-2ubuntu1) ...
Selecting previously unselected package libstdc++-14-dev:amd64.
Preparing to unpack .../019-libstdc++-14-dev_14.2.0-4ubuntu2_amd64.deb ...
Unpacking libstdc++-14-dev:amd64 (14.2.0-4ubuntu2) ...
Selecting previously unselected package g++-14-x86-64-linux-gnu.
Preparing to unpack .../020-g++-14-x86-64-linux-gnu_14.2.0-4ubuntu2_amd64.deb ...
Unpacking g++-14-x86-64-linux-gnu (14.2.0-4ubuntu2) ...
Selecting previously unselected package g++-14.
Preparing to unpack .../021-g++-14_14.2.0-4ubuntu2_amd64.deb ...
7[50;0f[42m[30mProgress: [  2%][49m[39m [█▌                                                                            ] 8Unpacking g++-14 (14.2.0-4ubuntu2) ...
Selecting previously unselected package g++-x86-64-linux-gnu.
Preparing to unpack .../022-g++-x86-64-linux-gnu_4%3a14.1.0-2ubuntu1_amd64.deb ...
Unpacking g++-x86-64-linux-gnu (4:14.1.0-2ubuntu1) ...
Selecting previously unselected package g++.
Preparing to unpack .../023-g++_4%3a14.1.0-2ubuntu1_amd64.deb ...
Unpacking g++ (4:14.1.0-2ubuntu1) ...
Selecting previously unselected package libdpkg-perl.
Preparing to unpack .../024-libdpkg-perl_1.22.11ubuntu1_all.deb ...
Unpacking libdpkg-perl (1.22.11ubuntu1) ...
Selecting previously unselected package lto-disabled-list.
Preparing to unpack .../025-lto-disabled-list_53_all.deb ...
Unpacking lto-disabled-list (53) ...
Selecting previously unselected package dpkg-dev.
Preparing to unpack .../026-dpkg-dev_1.22.11ubuntu1_all.deb ...
Unpacking dpkg-dev (1.22.11ubuntu1) ...
Selecting previously unselected package build-essential.
Preparing to unpack .../027-build-essential_12.10ubuntu1_amd64.deb ...
Unpacking build-essential (12.10ubuntu1) ...
Selecting previously unselected package node-fast-deep-equal.
Preparing to unpack .../028-node-fast-deep-equal_3.1.3-3_all.deb ...
Unpacking node-fast-deep-equal (3.1.3-3) ...
Selecting previously unselected package node-json-schema-traverse.
Preparing to unpack .../029-node-json-schema-traverse_1.0.0-3_all.deb ...
Unpacking node-json-schema-traverse (1.0.0-3) ...
Selecting previously unselected package node-jsonify.
Preparing to unpack .../030-node-jsonify_0.0.1-1_all.deb ...
Unpacking node-jsonify (0.0.1-1) ...
Selecting previously unselected package node-json-stable-stringify.
Preparing to unpack .../031-node-json-stable-stringify_1.0.2+repack1+~cs1.0.34-2_all.deb ...
Unpacking node-json-stable-stringify (1.0.2+repack1+~cs1.0.34-2) ...
7[50;0f[42m[30mProgress: [  3%][49m[39m [██▎                                                                           ] 8Selecting previously unselected package node-punycode.
Preparing to unpack .../032-node-punycode_2.2.3-2_all.deb ...
Unpacking node-punycode (2.2.3-2) ...
Selecting previously unselected package node-uri-js.
Preparing to unpack .../033-node-uri-js_4.4.0+dfsg-8_all.deb ...
Unpacking node-uri-js (4.4.0+dfsg-8) ...
Selecting previously unselected package node-ajv.
Preparing to unpack .../034-node-ajv_8.12.0~ds+~2.1.1-5_all.deb ...
Unpacking node-ajv (8.12.0~ds+~2.1.1-5) ...
Selecting previously unselected package libjs-inherits.
Preparing to unpack .../035-libjs-inherits_2.0.4-6_all.deb ...
Unpacking libjs-inherits (2.0.4-6) ...
Selecting previously unselected package node-inherits.
Preparing to unpack .../036-node-inherits_2.0.4-6_all.deb ...
Unpacking node-inherits (2.0.4-6) ...
Selecting previously unselected package node-core-util-is.
Preparing to unpack .../037-node-core-util-is_1.0.3-1_all.deb ...
Unpacking node-core-util-is (1.0.3-1) ...
Selecting previously unselected package node-safe-buffer.
Preparing to unpack .../038-node-safe-buffer_5.2.1+~cs2.1.2-3_all.deb ...
Unpacking node-safe-buffer (5.2.1+~cs2.1.2-3) ...
Selecting previously unselected package node-string-decoder.
Preparing to unpack .../039-node-string-decoder_1.3.0-6_all.deb ...
Unpacking node-string-decoder (1.3.0-6) ...
Selecting previously unselected package node-process-nextick-args.
Preparing to unpack .../040-node-process-nextick-args_2.0.1-3_all.deb ...
Unpacking node-process-nextick-args (2.0.1-3) ...
Selecting previously unselected package node-util-deprecate.
Preparing to unpack .../041-node-util-deprecate_1.0.2-3_all.deb ...
Unpacking node-util-deprecate (1.0.2-3) ...
Selecting previously unselected package node-isarray.
Preparing to unpack .../042-node-isarray_2.0.5-4_all.deb ...
7[50;0f[42m[30mProgress: [  4%][49m[39m [███▏                                                                          ] 8Unpacking node-isarray (2.0.5-4) ...
Selecting previously unselected package node-readable-stream.
Preparing to unpack .../043-node-readable-stream_3.6.0+~cs3.0.0-4build1_all.deb ...
Unpacking node-readable-stream (3.6.0+~cs3.0.0-4build1) ...
Selecting previously unselected package node-typedarray.
Preparing to unpack .../044-node-typedarray_0.0.7-1_all.deb ...
Unpacking node-typedarray (0.0.7-1) ...
Selecting previously unselected package node-concat-stream.
Preparing to unpack .../045-node-concat-stream_2.0.0+~2.0.0-2_all.deb ...
Unpacking node-concat-stream (2.0.0+~2.0.0-2) ...
Selecting previously unselected package node-ms.
Preparing to unpack .../046-node-ms_2.1.3+~cs0.7.31-3_all.deb ...
Unpacking node-ms (2.1.3+~cs0.7.31-3) ...
Selecting previously unselected package node-debug.
Preparing to unpack .../047-node-debug_4.3.4+~cs4.1.7-1_all.deb ...
Unpacking node-debug (4.3.4+~cs4.1.7-1) ...
Selecting previously unselected package node-esutils.
Preparing to unpack .../048-node-esutils_2.0.3+~2.0.0-1_all.deb ...
Unpacking node-esutils (2.0.3+~2.0.0-1) ...
Selecting previously unselected package node-doctrine.
Preparing to unpack .../049-node-doctrine_3.0.0-4_all.deb ...
Unpacking node-doctrine (3.0.0-4) ...
Selecting previously unselected package node-eslint-visitor-keys.
Preparing to unpack .../050-node-eslint-visitor-keys_3.3.0+~1.0.0-1_all.deb ...
Unpacking node-eslint-visitor-keys (3.3.0+~1.0.0-1) ...
Selecting previously unselected package node-estraverse.
Preparing to unpack .../051-node-estraverse_5.3.0+ds+~5.1.1-1_all.deb ...
Unpacking node-estraverse (5.3.0+ds+~5.1.1-1) ...
Selecting previously unselected package node-object-assign.
Preparing to unpack .../052-node-object-assign_4.1.1-7_all.deb ...
Unpacking node-object-assign (4.1.1-7) ...
7[50;0f[42m[30mProgress: [  5%][49m[39m [███▉                                                                          ] 8Selecting previously unselected package node-esrecurse.
Preparing to unpack .../053-node-esrecurse_4.3.0-2_all.deb ...
Unpacking node-esrecurse (4.3.0-2) ...
Selecting previously unselected package node-eslint-scope.
Preparing to unpack .../054-node-eslint-scope_7.1.1+~3.7.4-1_all.deb ...
Unpacking node-eslint-scope (7.1.1+~3.7.4-1) ...
Selecting previously unselected package node-espree.
Preparing to unpack .../055-node-espree_9.4.1~dfsg-2_all.deb ...
Unpacking node-espree (9.4.1~dfsg-2) ...
Selecting previously unselected package node-esquery.
Preparing to unpack .../056-node-esquery_1.4.2~ds-1_all.deb ...
Unpacking node-esquery (1.4.2~ds-1) ...
Selecting previously unselected package node-eslint-utils.
Preparing to unpack .../057-node-eslint-utils_3.0.0-3_all.deb ...
Unpacking node-eslint-utils (3.0.0-3) ...
Selecting previously unselected package node-flatted.
Preparing to unpack .../058-node-flatted_3.2.7~ds-1_all.deb ...
Unpacking node-flatted (3.2.7~ds-1) ...
Selecting previously unselected package node-fs.realpath.
Preparing to unpack .../059-node-fs.realpath_1.0.0-3_all.deb ...
Unpacking node-fs.realpath (1.0.0-3) ...
Selecting previously unselected package node-wrappy.
Preparing to unpack .../060-node-wrappy_1.0.2-3_all.deb ...
Unpacking node-wrappy (1.0.2-3) ...
Selecting previously unselected package node-once.
Preparing to unpack .../061-node-once_1.4.1-1_all.deb ...
Unpacking node-once (1.4.1-1) ...
Selecting previously unselected package node-inflight.
Preparing to unpack .../062-node-inflight_1.0.6-2_all.deb ...
Unpacking node-inflight (1.0.6-2) ...
Selecting previously unselected package node-balanced-match.
Preparing to unpack .../063-node-balanced-match_2.0.0-1_all.deb ...
Unpacking node-balanced-match (2.0.0-1) ...
7[50;0f[42m[30mProgress: [  6%][49m[39m [████▋                                                                         ] 8Selecting previously unselected package node-brace-expansion.
Preparing to unpack .../064-node-brace-expansion_2.0.1+~1.1.0-1_all.deb ...
Unpacking node-brace-expansion (2.0.1+~1.1.0-1) ...
Selecting previously unselected package node-minimatch.
Preparing to unpack .../065-node-minimatch_9.0.3-5_all.deb ...
Unpacking node-minimatch (9.0.3-5) ...
Selecting previously unselected package node-glob.
Preparing to unpack .../066-node-glob_8.1.0+~cs8.5.15-1_all.deb ...
Unpacking node-glob (8.1.0+~cs8.5.15-1) ...
Selecting previously unselected package node-rimraf.
Preparing to unpack .../067-node-rimraf_3.0.2-2_all.deb ...
Unpacking node-rimraf (3.0.2-2) ...
Selecting previously unselected package node-write.
Preparing to unpack .../068-node-write_2.0.0~6.0.1+~3.0.4+~2.0.0+~1.0.0+~2.0.1-1_all.deb ...
Unpacking node-write (2.0.0~6.0.1+~3.0.4+~2.0.0+~1.0.0+~2.0.1-1) ...
Selecting previously unselected package node-flat-cache.
Preparing to unpack .../069-node-flat-cache_3.0.4~6.0.1+~3.0.4+~2.0.0+~1.0.0+~2.0.1-1_all.deb ...
Unpacking node-flat-cache (3.0.4~6.0.1+~3.0.4+~2.0.0+~1.0.0+~2.0.1-1) ...
Selecting previously unselected package node-file-entry-cache.
Preparing to unpack .../070-node-file-entry-cache_6.0.1+~3.0.4+~2.0.0+~1.0.0+~2.0.1-1_all.deb ...
Unpacking node-file-entry-cache (6.0.1+~3.0.4+~2.0.0+~1.0.0+~2.0.1-1) ...
Selecting previously unselected package node-functional-red-black-tree.
Preparing to unpack .../071-node-functional-red-black-tree_1.0.1+20181105-7_all.deb ...
Unpacking node-functional-red-black-tree (1.0.1+20181105-7) ...
Selecting previously unselected package node-is-extglob.
Preparing to unpack .../072-node-is-extglob_2.1.1-5_all.deb ...
Unpacking node-is-extglob (2.1.1-5) ...
Selecting previously unselected package node-is-glob.
Preparing to unpack .../073-node-is-glob_4.0.3-2_all.deb ...
Unpacking node-is-glob (4.0.3-2) ...
Selecting previously unselected package node-path-dirname.
Preparing to unpack .../074-node-path-dirname_1.0.2-2_all.deb ...
7[50;0f[42m[30mProgress: [  7%][49m[39m [█████▍                                                                        ] 8Unpacking node-path-dirname (1.0.2-2) ...
Selecting previously unselected package node-glob-parent.
Preparing to unpack .../075-node-glob-parent_6.0.2+~5.1.1-2_all.deb ...
Unpacking node-glob-parent (6.0.2+~5.1.1-2) ...
Selecting previously unselected package node-globals.
Preparing to unpack .../076-node-globals_13.23.0-1_all.deb ...
Unpacking node-globals (13.23.0-1) ...
Selecting previously unselected package node-resolve-from.
Preparing to unpack .../077-node-resolve-from_5.0.0+~3.1.0+~3.3.0+~2.0.0-1_all.deb ...
Unpacking node-resolve-from (5.0.0+~3.1.0+~3.3.0+~2.0.0-1) ...
Selecting previously unselected package node-imurmurhash.
Preparing to unpack .../078-node-imurmurhash_0.1.4+dfsg+~0.1.1-2_all.deb ...
Unpacking node-imurmurhash (0.1.4+dfsg+~0.1.1-2) ...
Selecting previously unselected package node-ignore.
Preparing to unpack .../079-node-ignore_5.2.1-1_all.deb ...
Unpacking node-ignore (5.2.1-1) ...
Selecting previously unselected package node-prelude-ls.
Preparing to unpack .../080-node-prelude-ls_1.2.1+dfsg-3_all.deb ...
Unpacking node-prelude-ls (1.2.1+dfsg-3) ...
Selecting previously unselected package node-type-check.
Preparing to unpack .../081-node-type-check_0.4.0+dfsg-3_all.deb ...
Unpacking node-type-check (0.4.0+dfsg-3) ...
Selecting previously unselected package node-levn.
Preparing to unpack .../082-node-levn_0.4.1+dfsg-2_all.deb ...
Unpacking node-levn (0.4.1+dfsg-2) ...
Selecting previously unselected package node-lodash.
Preparing to unpack .../083-node-lodash_4.17.21+dfsg+~cs8.31.198.20210220-9_all.deb ...
Unpacking node-lodash (4.17.21+dfsg+~cs8.31.198.20210220-9) ...
Selecting previously unselected package node-memfs.
Preparing to unpack .../084-node-memfs_3.4.12+~cs1.0.3-1_all.deb ...
Unpacking node-memfs (3.4.12+~cs1.0.3-1) ...
7[50;0f[42m[30mProgress: [  8%][49m[39m [██████▎                                                                       ] 8Selecting previously unselected package node-mkdirp.
Preparing to unpack .../085-node-mkdirp_1.0.4+~1.0.2-4_all.deb ...
Unpacking node-mkdirp (1.0.4+~1.0.2-4) ...
Selecting previously unselected package node-deep-is.
Preparing to unpack .../086-node-deep-is_0.1.4-1_all.deb ...
Unpacking node-deep-is (0.1.4-1) ...
Selecting previously unselected package node-fast-levenshtein.
Preparing to unpack .../087-node-fast-levenshtein_2.0.6+ds-3_all.deb ...
Unpacking node-fast-levenshtein (2.0.6+ds-3) ...
Selecting previously unselected package node-optionator.
Preparing to unpack .../088-node-optionator_0.9.1+dfsg+~cs1.2.3-1_all.deb ...
Unpacking node-optionator (0.9.1+dfsg+~cs1.2.3-1) ...
Selecting previously unselected package node-progress.
Preparing to unpack .../089-node-progress_2.0.3-2_all.deb ...
Unpacking node-progress (2.0.3-2) ...
Selecting previously unselected package libjs-regenerate.
Preparing to unpack .../090-libjs-regenerate_1.4.2-3_all.deb ...
Unpacking libjs-regenerate (1.4.2-3) ...
Selecting previously unselected package node-regenerate.
Preparing to unpack .../091-node-regenerate_1.4.2-3_all.deb ...
Unpacking node-regenerate (1.4.2-3) ...
Selecting previously unselected package node-regenerate-unicode-properties.
Preparing to unpack .../092-node-regenerate-unicode-properties_10.1.0+ds-1_all.deb ...
Unpacking node-regenerate-unicode-properties (10.1.0+ds-1) ...
Selecting previously unselected package node-regexpp.
Preparing to unpack .../093-node-regexpp_3.2.0-5_all.deb ...
Unpacking node-regexpp (3.2.0-5) ...
Selecting previously unselected package node-lru-cache.
Preparing to unpack .../094-node-lru-cache_10.0.1-3_all.deb ...
Unpacking node-lru-cache (10.0.1-3) ...
Selecting previously unselected package node-semver.
Preparing to unpack .../095-node-semver_7.6.1+~7.5.8-1_all.deb ...
7[50;0f[42m[30mProgress: [  9%][49m[39m [███████                                                                       ] 8Unpacking node-semver (7.6.1+~7.5.8-1) ...
Selecting previously unselected package node-strip-json-comments.
Preparing to unpack .../096-node-strip-json-comments_4.0.0-4_all.deb ...
Unpacking node-strip-json-comments (4.0.0-4) ...
Selecting previously unselected package node-json-schema.
Preparing to unpack .../097-node-json-schema_0.4.0+~7.0.11-1_all.deb ...
Unpacking node-json-schema (0.4.0+~7.0.11-1) ...
Selecting previously unselected package node-v8-compile-cache.
Preparing to unpack .../098-node-v8-compile-cache_2.4.0-2_all.deb ...
Unpacking node-v8-compile-cache (2.4.0-2) ...
Selecting previously unselected package eslint.
Preparing to unpack .../099-eslint_6.4.0~dfsg+~6.1.9-12_all.deb ...
Unpacking eslint (6.4.0~dfsg+~6.1.9-12) ...
Selecting previously unselected package libfakeroot:amd64.
Preparing to unpack .../100-libfakeroot_1.36-1_amd64.deb ...
Unpacking libfakeroot:amd64 (1.36-1) ...
Selecting previously unselected package fakeroot.
Preparing to unpack .../101-fakeroot_1.36-1_amd64.deb ...
Unpacking fakeroot (1.36-1) ...
Selecting previously unselected package gyp.
Preparing to unpack .../102-gyp_0.16.2-1_all.deb ...
Unpacking gyp (0.16.2-1) ...
Selecting previously unselected package node-neo-async.
Preparing to unpack .../103-node-neo-async_2.6.2+~cs3.0.0-3_all.deb ...
Unpacking node-neo-async (2.6.2+~cs3.0.0-3) ...
Selecting previously unselected package node-arrify.
Preparing to unpack .../104-node-arrify_2.0.1-3_all.deb ...
Unpacking node-arrify (2.0.1-3) ...
Selecting previously unselected package node-is-plain-obj.
Preparing to unpack .../105-node-is-plain-obj_3.0.0-2_all.deb ...
Unpacking node-is-plain-obj (3.0.0-2) ...
7[50;0f[42m[30mProgress: [ 10%][49m[39m [███████▊                                                                      ] 8Selecting previously unselected package node-is-buffer.
Preparing to unpack .../106-node-is-buffer_2.0.5-2_all.deb ...
Unpacking node-is-buffer (2.0.5-2) ...
Selecting previously unselected package node-kind-of.
Preparing to unpack .../107-node-kind-of_6.0.3+dfsg-2_all.deb ...
Unpacking node-kind-of (6.0.3+dfsg-2) ...
Selecting previously unselected package node-minimist.
Preparing to unpack .../108-node-minimist_1.2.8+~cs5.3.5-1_all.deb ...
Unpacking node-minimist (1.2.8+~cs5.3.5-1) ...
Selecting previously unselected package node-wordwrap.
Preparing to unpack .../109-node-wordwrap_1.0.0-4_all.deb ...
Unpacking node-wordwrap (1.0.0-4) ...
Selecting previously unselected package node-optimist.
Preparing to unpack .../110-node-optimist_0.6.1+~0.0.30-2_all.deb ...
Unpacking node-optimist (0.6.1+~0.0.30-2) ...
Selecting previously unselected package libjs-source-map.
Preparing to unpack .../111-libjs-source-map_0.7.0++dfsg2+really.0.6.1-15_all.deb ...
Unpacking libjs-source-map (0.7.0++dfsg2+really.0.6.1-15) ...
Selecting previously unselected package node-source-map.
Preparing to unpack .../112-node-source-map_0.7.0++dfsg2+really.0.6.1-15_all.deb ...
Unpacking node-source-map (0.7.0++dfsg2+really.0.6.1-15) ...
Selecting previously unselected package handlebars.
Preparing to unpack .../113-handlebars_3%3a4.7.7+~4.1.0-1_all.deb ...
Unpacking handlebars (3:4.7.7+~4.1.0-1) ...
Selecting previously unselected package javascript-common.
Preparing to unpack .../114-javascript-common_11+nmu1_all.deb ...
Unpacking javascript-common (11+nmu1) ...
Selecting previously unselected package libabsl20230802:amd64.
Preparing to unpack .../115-libabsl20230802_20230802.1-4ubuntu1.2_amd64.deb ...
Unpacking libabsl20230802:amd64 (20230802.1-4ubuntu1.2) ...
Selecting previously unselected package libalgorithm-diff-perl.
Preparing to unpack .../116-libalgorithm-diff-perl_1.201-1_all.deb ...
7[50;0f[42m[30mProgress: [ 11%][49m[39m [████████▌                                                                     ] 8Unpacking libalgorithm-diff-perl (1.201-1) ...
Selecting previously unselected package libalgorithm-diff-xs-perl:amd64.
Preparing to unpack .../117-libalgorithm-diff-xs-perl_0.04-8build3_amd64.deb ...
Unpacking libalgorithm-diff-xs-perl:amd64 (0.04-8build3) ...
Selecting previously unselected package libalgorithm-merge-perl.
Preparing to unpack .../118-libalgorithm-merge-perl_0.08-5_all.deb ...
Unpacking libalgorithm-merge-perl (0.08-5) ...
Selecting previously unselected package libclone-perl:amd64.
Preparing to unpack .../119-libclone-perl_0.46-1build3_amd64.deb ...
Unpacking libclone-perl:amd64 (0.46-1build3) ...
Selecting previously unselected package libdata-dump-perl.
Preparing to unpack .../120-libdata-dump-perl_1.25-1_all.deb ...
Unpacking libdata-dump-perl (1.25-1) ...
Selecting previously unselected package libdrm-amdgpu1:amd64.
Preparing to unpack .../121-libdrm-amdgpu1_2.4.122-1_amd64.deb ...
Unpacking libdrm-amdgpu1:amd64 (2.4.122-1) ...
Selecting previously unselected package libpciaccess0:amd64.
Preparing to unpack .../122-libpciaccess0_0.17-3build1_amd64.deb ...
Unpacking libpciaccess0:amd64 (0.17-3build1) ...
Selecting previously unselected package libdrm-intel1:amd64.
Preparing to unpack .../123-libdrm-intel1_2.4.122-1_amd64.deb ...
Unpacking libdrm-intel1:amd64 (2.4.122-1) ...
Selecting previously unselected package libdrm-nouveau2:amd64.
Preparing to unpack .../124-libdrm-nouveau2_2.4.122-1_amd64.deb ...
Unpacking libdrm-nouveau2:amd64 (2.4.122-1) ...
Selecting previously unselected package libdrm-radeon1:amd64.
Preparing to unpack .../125-libdrm-radeon1_2.4.122-1_amd64.deb ...
Unpacking libdrm-radeon1:amd64 (2.4.122-1) ...
Selecting previously unselected package libwayland-server0:amd64.
Preparing to unpack .../126-libwayland-server0_1.23.0-1_amd64.deb ...
Unpacking libwayland-server0:amd64 (1.23.0-1) ...
Selecting previously unselected package libxcb-randr0:amd64.
Preparing to unpack .../127-libxcb-randr0_1.17.0-2_amd64.deb ...
7[50;0f[42m[30mProgress: [ 12%][49m[39m [█████████▍                                                                    ] 8Unpacking libxcb-randr0:amd64 (1.17.0-2) ...
Selecting previously unselected package libglapi-mesa:amd64.
Preparing to unpack .../128-libglapi-mesa_24.2.8-1ubuntu1~24.10.1_amd64.deb ...
Unpacking libglapi-mesa:amd64 (24.2.8-1ubuntu1~24.10.1) ...
Selecting previously unselected package libllvm19:amd64.
Preparing to unpack .../129-libllvm19_1%3a19.1.1-1ubuntu1_amd64.deb ...
Unpacking libllvm19:amd64 (1:19.1.1-1ubuntu1) ...
Selecting previously unselected package libx11-xcb1:amd64.
Preparing to unpack .../130-libx11-xcb1_2%3a1.8.7-1build1_amd64.deb ...
Unpacking libx11-xcb1:amd64 (2:1.8.7-1build1) ...
Selecting previously unselected package libxcb-dri2-0:amd64.
Preparing to unpack .../131-libxcb-dri2-0_1.17.0-2_amd64.deb ...
Unpacking libxcb-dri2-0:amd64 (1.17.0-2) ...
Selecting previously unselected package libxcb-dri3-0:amd64.
Preparing to unpack .../132-libxcb-dri3-0_1.17.0-2_amd64.deb ...
Unpacking libxcb-dri3-0:amd64 (1.17.0-2) ...
Selecting previously unselected package libxcb-present0:amd64.
Preparing to unpack .../133-libxcb-present0_1.17.0-2_amd64.deb ...
Unpacking libxcb-present0:amd64 (1.17.0-2) ...
Selecting previously unselected package libxcb-sync1:amd64.
Preparing to unpack .../134-libxcb-sync1_1.17.0-2_amd64.deb ...
Unpacking libxcb-sync1:amd64 (1.17.0-2) ...
Selecting previously unselected package libxcb-xfixes0:amd64.
Preparing to unpack .../135-libxcb-xfixes0_1.17.0-2_amd64.deb ...
Unpacking libxcb-xfixes0:amd64 (1.17.0-2) ...
Selecting previously unselected package libxshmfence1:amd64.
Preparing to unpack .../136-libxshmfence1_1.3-1build5_amd64.deb ...
Unpacking libxshmfence1:amd64 (1.3-1build5) ...
Selecting previously unselected package mesa-libgallium:amd64.
Preparing to unpack .../137-mesa-libgallium_24.2.8-1ubuntu1~24.10.1_amd64.deb ...
Unpacking mesa-libgallium:amd64 (24.2.8-1ubuntu1~24.10.1) ...
7[50;0f[42m[30mProgress: [ 13%][49m[39m [██████████▏                                                                   ] 8Selecting previously unselected package libgbm1:amd64.
Preparing to unpack .../138-libgbm1_24.2.8-1ubuntu1~24.10.1_amd64.deb ...
Unpacking libgbm1:amd64 (24.2.8-1ubuntu1~24.10.1) ...
Selecting previously unselected package libwayland-client0:amd64.
Preparing to unpack .../139-libwayland-client0_1.23.0-1_amd64.deb ...
Unpacking libwayland-client0:amd64 (1.23.0-1) ...
Selecting previously unselected package libxcb-shm0:amd64.
Preparing to unpack .../140-libxcb-shm0_1.17.0-2_amd64.deb ...
Unpacking libxcb-shm0:amd64 (1.17.0-2) ...
Selecting previously unselected package libegl-mesa0:amd64.
Preparing to unpack .../141-libegl-mesa0_24.2.8-1ubuntu1~24.10.1_amd64.deb ...
Unpacking libegl-mesa0:amd64 (24.2.8-1ubuntu1~24.10.1) ...
Selecting previously unselected package libencode-locale-perl.
Preparing to unpack .../142-libencode-locale-perl_1.05-3_all.deb ...
Unpacking libencode-locale-perl (1.05-3) ...
Selecting previously unselected package libipc-system-simple-perl.
Preparing to unpack .../143-libipc-system-simple-perl_1.30-2_all.deb ...
Unpacking libipc-system-simple-perl (1.30-2) ...
Selecting previously unselected package libfile-basedir-perl.
Preparing to unpack .../144-libfile-basedir-perl_0.09-2_all.deb ...
Unpacking libfile-basedir-perl (0.09-2) ...
Selecting previously unselected package liburi-perl.
Preparing to unpack .../145-liburi-perl_5.28-1_all.deb ...
Unpacking liburi-perl (5.28-1) ...
Selecting previously unselected package libfile-desktopentry-perl.
Preparing to unpack .../146-libfile-desktopentry-perl_0.22-3_all.deb ...
Unpacking libfile-desktopentry-perl (0.22-3) ...
Selecting previously unselected package libfile-fcntllock-perl.
Preparing to unpack .../147-libfile-fcntllock-perl_0.22-4ubuntu5_amd64.deb ...
Unpacking libfile-fcntllock-perl (0.22-4ubuntu5) ...
Selecting previously unselected package libtimedate-perl.
Preparing to unpack .../148-libtimedate-perl_2.3300-2_all.deb ...
7[50;0f[42m[30mProgress: [ 14%][49m[39m [██████████▉                                                                   ] 8Unpacking libtimedate-perl (2.3300-2) ...
Selecting previously unselected package libhttp-date-perl.
Preparing to unpack .../149-libhttp-date-perl_6.06-1_all.deb ...
Unpacking libhttp-date-perl (6.06-1) ...
Selecting previously unselected package libfile-listing-perl.
Preparing to unpack .../150-libfile-listing-perl_6.16-1_all.deb ...
Unpacking libfile-listing-perl (6.16-1) ...
Selecting previously unselected package libfile-mimeinfo-perl.
Preparing to unpack .../151-libfile-mimeinfo-perl_0.35-1_all.deb ...
Unpacking libfile-mimeinfo-perl (0.35-1) ...
Selecting previously unselected package libfont-afm-perl.
Preparing to unpack .../152-libfont-afm-perl_1.20-4_all.deb ...
Unpacking libfont-afm-perl (1.20-4) ...
Selecting previously unselected package libgdk-pixbuf2.0-common.
Preparing to unpack .../153-libgdk-pixbuf2.0-common_2.42.12+dfsg-1_all.deb ...
Unpacking libgdk-pixbuf2.0-common (2.42.12+dfsg-1) ...
Selecting previously unselected package libgdk-pixbuf-2.0-0:amd64.
Preparing to unpack .../154-libgdk-pixbuf-2.0-0_2.42.12+dfsg-1_amd64.deb ...
Unpacking libgdk-pixbuf-2.0-0:amd64 (2.42.12+dfsg-1) ...
Selecting previously unselected package libgdk-pixbuf2.0-bin.
Preparing to unpack .../155-libgdk-pixbuf2.0-bin_2.42.12+dfsg-1_amd64.deb ...
Unpacking libgdk-pixbuf2.0-bin (2.42.12+dfsg-1) ...
Selecting previously unselected package libgl1-amber-dri:amd64.
Preparing to unpack .../156-libgl1-amber-dri_21.3.9-0ubuntu2_amd64.deb ...
Unpacking libgl1-amber-dri:amd64 (21.3.9-0ubuntu2) ...
Selecting previously unselected package libvulkan1:amd64.
Preparing to unpack .../157-libvulkan1_1.3.290.0-1_amd64.deb ...
Unpacking libvulkan1:amd64 (1.3.290.0-1) ...
Selecting previously unselected package libgl1-mesa-dri:amd64.
Preparing to unpack .../158-libgl1-mesa-dri_24.2.8-1ubuntu1~24.10.1_amd64.deb ...
Unpacking libgl1-mesa-dri:amd64 (24.2.8-1ubuntu1~24.10.1) ...
7[50;0f[42m[30mProgress: [ 15%][49m[39m [███████████▋                                                                  ] 8Selecting previously unselected package libxcb-glx0:amd64.
Preparing to unpack .../159-libxcb-glx0_1.17.0-2_amd64.deb ...
Unpacking libxcb-glx0:amd64 (1.17.0-2) ...
Selecting previously unselected package libxfixes3:amd64.
Preparing to unpack .../160-libxfixes3_1%3a6.0.0-2build1_amd64.deb ...
Unpacking libxfixes3:amd64 (1:6.0.0-2build1) ...
Selecting previously unselected package libxxf86vm1:amd64.
Preparing to unpack .../161-libxxf86vm1_1%3a1.1.4-1build4_amd64.deb ...
Unpacking libxxf86vm1:amd64 (1:1.1.4-1build4) ...
Selecting previously unselected package libglx-mesa0:amd64.
Preparing to unpack .../162-libglx-mesa0_24.2.8-1ubuntu1~24.10.1_amd64.deb ...
Unpacking libglx-mesa0:amd64 (24.2.8-1ubuntu1~24.10.1) ...
Selecting previously unselected package libhtml-tagset-perl.
Preparing to unpack .../163-libhtml-tagset-perl_3.24-1_all.deb ...
Unpacking libhtml-tagset-perl (3.24-1) ...
Selecting previously unselected package libhtml-parser-perl:amd64.
Preparing to unpack .../164-libhtml-parser-perl_3.83-1_amd64.deb ...
Unpacking libhtml-parser-perl:amd64 (3.83-1) ...
Selecting previously unselected package libio-html-perl.
Preparing to unpack .../165-libio-html-perl_1.004-3_all.deb ...
Unpacking libio-html-perl (1.004-3) ...
Selecting previously unselected package liblwp-mediatypes-perl.
Preparing to unpack .../166-liblwp-mediatypes-perl_6.04-2_all.deb ...
Unpacking liblwp-mediatypes-perl (6.04-2) ...
Selecting previously unselected package libhttp-message-perl.
Preparing to unpack .../167-libhttp-message-perl_6.46-1ubuntu1_all.deb ...
Unpacking libhttp-message-perl (6.46-1ubuntu1) ...
Selecting previously unselected package libhtml-form-perl.
Preparing to unpack .../168-libhtml-form-perl_6.11-1_all.deb ...
Unpacking libhtml-form-perl (6.11-1) ...
Selecting previously unselected package libhtml-tree-perl.
Preparing to unpack .../169-libhtml-tree-perl_5.07-3_all.deb ...
7[50;0f[42m[30mProgress: [ 16%][49m[39m [████████████▍                                                                 ] 8Unpacking libhtml-tree-perl (5.07-3) ...
Selecting previously unselected package libhtml-format-perl.
Preparing to unpack .../170-libhtml-format-perl_2.16-2_all.deb ...
Unpacking libhtml-format-perl (2.16-2) ...
Selecting previously unselected package libhttp-cookies-perl.
Preparing to unpack .../171-libhttp-cookies-perl_6.11-1_all.deb ...
Unpacking libhttp-cookies-perl (6.11-1) ...
Selecting previously unselected package libhttp-daemon-perl.
Preparing to unpack .../172-libhttp-daemon-perl_6.16-1_all.deb ...
Unpacking libhttp-daemon-perl (6.16-1) ...
Selecting previously unselected package libhttp-negotiate-perl.
Preparing to unpack .../173-libhttp-negotiate-perl_6.01-2_all.deb ...
Unpacking libhttp-negotiate-perl (6.01-2) ...
Selecting previously unselected package x11-common.
Preparing to unpack .../174-x11-common_1%3a7.7+23ubuntu3_all.deb ...
Unpacking x11-common (1:7.7+23ubuntu3) ...
Selecting previously unselected package libice6:amd64.
Preparing to unpack .../175-libice6_2%3a1.0.10-1build3_amd64.deb ...
Unpacking libice6:amd64 (2:1.0.10-1build3) ...
Selecting previously unselected package perl-openssl-defaults:amd64.
Preparing to unpack .../176-perl-openssl-defaults_7build3_amd64.deb ...
Unpacking perl-openssl-defaults:amd64 (7build3) ...
Selecting previously unselected package libnet-ssleay-perl:amd64.
Preparing to unpack .../177-libnet-ssleay-perl_1.94-1build4_amd64.deb ...
Unpacking libnet-ssleay-perl:amd64 (1.94-1build4) ...
Selecting previously unselected package libio-socket-ssl-perl.
Preparing to unpack .../178-libio-socket-ssl-perl_2.088-1_all.deb ...
Unpacking libio-socket-ssl-perl (2.088-1) ...
Selecting previously unselected package libio-stringy-perl.
Preparing to unpack .../179-libio-stringy-perl_2.113-2_all.deb ...
Unpacking libio-stringy-perl (2.113-2) ...
7[50;0f[42m[30mProgress: [ 17%][49m[39m [█████████████▎                                                                ] 8Selecting previously unselected package libjs-async.
Preparing to unpack .../180-libjs-async_0.8.0-6_all.deb ...
Unpacking libjs-async (0.8.0-6) ...
Selecting previously unselected package libjs-events.
Preparing to unpack .../181-libjs-events_3.3.0+~3.0.0-3_all.deb ...
Unpacking libjs-events (3.3.0+~3.0.0-3) ...
Selecting previously unselected package libjs-is-typedarray.
Preparing to unpack .../182-libjs-is-typedarray_1.0.0-4_all.deb ...
Unpacking libjs-is-typedarray (1.0.0-4) ...
Selecting previously unselected package libjs-prettify.
Preparing to unpack .../183-libjs-prettify_2015.12.04+dfsg-1.1_all.deb ...
Unpacking libjs-prettify (2015.12.04+dfsg-1.1) ...
Selecting previously unselected package libjs-sprintf-js.
Preparing to unpack .../184-libjs-sprintf-js_1.1.2+ds1+~1.1.2-1_all.deb ...
Unpacking libjs-sprintf-js (1.1.2+ds1+~1.1.2-1) ...
Selecting previously unselected package libjs-typedarray-to-buffer.
Preparing to unpack .../185-libjs-typedarray-to-buffer_4.0.0-2_all.deb ...
Unpacking libjs-typedarray-to-buffer (4.0.0-2) ...
Selecting previously unselected package node-lodash-packages.
Preparing to unpack .../186-node-lodash-packages_4.17.21+dfsg+~cs8.31.198.20210220-9_all.deb ...
Unpacking node-lodash-packages (4.17.21+dfsg+~cs8.31.198.20210220-9) ...
Selecting previously unselected package node-function-bind.
Preparing to unpack .../187-node-function-bind_1.1.2+~cs2.1.14-1_all.deb ...
Unpacking node-function-bind (1.1.2+~cs2.1.14-1) ...
Selecting previously unselected package node-object-inspect.
Preparing to unpack .../188-node-object-inspect_1.12.2+~cs1.8.1-1_all.deb ...
Unpacking node-object-inspect (1.12.2+~cs1.8.1-1) ...
Selecting previously unselected package node-es-abstract.
Preparing to unpack .../189-node-es-abstract_1.20.4+~cs26.27.47-2_all.deb ...
Unpacking node-es-abstract (1.20.4+~cs26.27.47-2) ...
Selecting previously unselected package node-resolve.
Preparing to unpack .../190-node-resolve_1.22.8+~cs5.34.15-2_all.deb ...
Unpacking node-resolve (1.22.8+~cs5.34.15-2) ...
7[50;0f[42m[30mProgress: [ 18%][49m[39m [██████████████                                                                ] 8Selecting previously unselected package node-define-properties.
Preparing to unpack .../191-node-define-properties_1.2.1+~cs2.2.3-1_all.deb ...
Unpacking node-define-properties (1.2.1+~cs2.2.3-1) ...
Selecting previously unselected package node-debbundle-es-to-primitive.
Preparing to unpack .../192-node-debbundle-es-to-primitive_1.2.1+~cs9.7.25-2_all.deb ...
Unpacking node-debbundle-es-to-primitive (1.2.1+~cs9.7.25-2) ...
Selecting previously unselected package node-isobject.
Preparing to unpack .../193-node-isobject_4.0.0-2_all.deb ...
Unpacking node-isobject (4.0.0-2) ...
Selecting previously unselected package node-is-descriptor.
Preparing to unpack .../194-node-is-descriptor_3.0.0-2_all.deb ...
Unpacking node-is-descriptor (3.0.0-2) ...
Selecting previously unselected package node-define-property.
Preparing to unpack .../195-node-define-property_2.0.2+really+2.0.2-3_all.deb ...
Unpacking node-define-property (2.0.2+really+2.0.2-3) ...
Selecting previously unselected package node-defined.
Preparing to unpack .../196-node-defined_1.0.1+~1.0.0-1_all.deb ...
Unpacking node-defined (1.0.1+~1.0.0-1) ...
Selecting previously unselected package node-abbrev.
Preparing to unpack .../197-node-abbrev_1.1.1+~1.1.2-1_all.deb ...
Unpacking node-abbrev (1.1.1+~1.1.2-1) ...
Selecting previously unselected package node-archy.
Preparing to unpack .../198-node-archy_1.0.0-6_all.deb ...
Unpacking node-archy (1.0.0-6) ...
Selecting previously unselected package node-async.
Preparing to unpack .../199-node-async_0.8.0-6_all.deb ...
Unpacking node-async (0.8.0-6) ...
Selecting previously unselected package node-convert-source-map.
Preparing to unpack .../200-node-convert-source-map_1.9.0+~1.5.2-1_all.deb ...
Unpacking node-convert-source-map (1.9.0+~1.5.2-1) ...
Selecting previously unselected package node-decamelize.
Preparing to unpack .../201-node-decamelize_4.0.0-2_all.deb ...
7[50;0f[42m[30mProgress: [ 19%][49m[39m [██████████████▊                                                               ] 8Unpacking node-decamelize (4.0.0-2) ...
Selecting previously unselected package node-es6-error.
Preparing to unpack .../202-node-es6-error_4.1.1-5_all.deb ...
Unpacking node-es6-error (4.1.1-5) ...
Selecting previously unselected package node-esprima.
Preparing to unpack .../203-node-esprima_4.0.1+ds+~4.0.3-2_all.deb ...
Unpacking node-esprima (4.0.1+ds+~4.0.3-2) ...
Selecting previously unselected package node-escodegen.
Preparing to unpack .../204-node-escodegen_2.1.0+dfsg+~0.0.8-1_all.deb ...
Unpacking node-escodegen (2.1.0+dfsg+~0.0.8-1) ...
Selecting previously unselected package node-commondir.
Preparing to unpack .../205-node-commondir_1.0.1+~1.0.0-1_all.deb ...
Unpacking node-commondir (1.0.1+~1.0.0-1) ...
Selecting previously unselected package node-is-number.
Preparing to unpack .../206-node-is-number_7.0.0-4_all.deb ...
Unpacking node-is-number (7.0.0-4) ...
Selecting previously unselected package node-repeat-string.
Preparing to unpack .../207-node-repeat-string_1.6.1+repack-1_all.deb ...
Unpacking node-repeat-string (1.6.1+repack-1) ...
Selecting previously unselected package node-to-regex-range.
Preparing to unpack .../208-node-to-regex-range_5.0.1-4_all.deb ...
Unpacking node-to-regex-range (5.0.1-4) ...
Selecting previously unselected package node-fill-range.
Preparing to unpack .../209-node-fill-range_7.1.1+~7.0.3-1_all.deb ...
Unpacking node-fill-range (7.1.1+~7.0.3-1) ...
Selecting previously unselected package node-braces.
Preparing to unpack .../210-node-braces_3.0.3+~3.0.4-1_all.deb ...
Unpacking node-braces (3.0.3+~3.0.4-1) ...
Selecting previously unselected package node-normalize-path.
Preparing to unpack .../211-node-normalize-path_3.0.0+~3.0.0-1_all.deb ...
Unpacking node-normalize-path (3.0.0+~3.0.0-1) ...
7[50;0f[42m[30mProgress: [ 20%][49m[39m [███████████████▌                                                              ] 8Selecting previously unselected package node-anymatch.
Preparing to unpack .../212-node-anymatch_3.1.3+~cs4.6.1-2_all.deb ...
Unpacking node-anymatch (3.1.3+~cs4.6.1-2) ...
Selecting previously unselected package node-micromatch.
Preparing to unpack .../213-node-micromatch_4.0.7+~4.0.9-1_all.deb ...
Unpacking node-micromatch (4.0.7+~4.0.9-1) ...
Selecting previously unselected package node-pify.
Preparing to unpack .../214-node-pify_5.0.0+~cs5.0.1-1_all.deb ...
Unpacking node-pify (5.0.0+~cs5.0.1-1) ...
Selecting previously unselected package node-path-type.
Preparing to unpack .../215-node-path-type_4.0.0-3_all.deb ...
Unpacking node-path-type (4.0.0-3) ...
Selecting previously unselected package node-n3.
Preparing to unpack .../216-node-n3_1.16.3+~1.2.3+~1.10.4-1_all.deb ...
Unpacking node-n3 (1.16.3+~1.2.3+~1.10.4-1) ...
Selecting previously unselected package node-slash.
Preparing to unpack .../217-node-slash_4.0.0-3_all.deb ...
Unpacking node-slash (4.0.0-3) ...
Selecting previously unselected package node-globby.
Preparing to unpack .../218-node-globby_13.1.3+~cs16.25.40-2_all.deb ...
Unpacking node-globby (13.1.3+~cs16.25.40-2) ...
Selecting previously unselected package node-graceful-fs.
Preparing to unpack .../219-node-graceful-fs_4.2.10-1_all.deb ...
Unpacking node-graceful-fs (4.2.10-1) ...
Selecting previously unselected package node-is-path-cwd.
Preparing to unpack .../220-node-is-path-cwd_2.2.0-2_all.deb ...
Unpacking node-is-path-cwd (2.2.0-2) ...
Selecting previously unselected package node-path-is-inside.
Preparing to unpack .../221-node-path-is-inside_1.0.2+~1.0.0-1_all.deb ...
Unpacking node-path-is-inside (1.0.2+~1.0.0-1) ...
Selecting previously unselected package node-is-path-inside.
Preparing to unpack .../222-node-is-path-inside_3.0.3-2_all.deb ...
7[50;0f[42m[30mProgress: [ 21%][49m[39m [████████████████▍                                                             ] 8Unpacking node-is-path-inside (3.0.3-2) ...
Selecting previously unselected package node-escape-string-regexp.
Preparing to unpack .../223-node-escape-string-regexp_4.0.0-2_all.deb ...
Unpacking node-escape-string-regexp (4.0.0-2) ...
Selecting previously unselected package node-indent-string.
Preparing to unpack .../224-node-indent-string_4.0.0-2_all.deb ...
Unpacking node-indent-string (4.0.0-2) ...
Selecting previously unselected package node-p-map.
Preparing to unpack .../225-node-p-map_4.0.0+~3.1.0+~3.0.1-2_all.deb ...
Unpacking node-p-map (4.0.0+~3.1.0+~3.0.1-2) ...
Selecting previously unselected package node-del.
Preparing to unpack .../226-node-del_7.0.0-5_all.deb ...
Unpacking node-del (7.0.0-5) ...
Selecting previously unselected package node-make-dir.
Preparing to unpack .../227-node-make-dir_3.1.0-3_all.deb ...
Unpacking node-make-dir (3.1.0-3) ...
Selecting previously unselected package node-p-limit.
Preparing to unpack .../228-node-p-limit_4.0.0+~cs4.0.0-5_all.deb ...
Unpacking node-p-limit (4.0.0+~cs4.0.0-5) ...
Selecting previously unselected package node-p-locate.
Preparing to unpack .../229-node-p-locate_6.0.0-12_all.deb ...
Unpacking node-p-locate (6.0.0-12) ...
Selecting previously unselected package node-locate-path.
Preparing to unpack .../230-node-locate-path_7.1.1-2_all.deb ...
Unpacking node-locate-path (7.1.1-2) ...
Selecting previously unselected package node-path-exists.
Preparing to unpack .../231-node-path-exists_5.0.0-8_all.deb ...
Unpacking node-path-exists (5.0.0-8) ...
Selecting previously unselected package node-find-up.
Preparing to unpack .../232-node-find-up_6.3.0-7_all.deb ...
Unpacking node-find-up (6.3.0-7) ...
7[50;0f[42m[30mProgress: [ 22%][49m[39m [█████████████████▏                                                            ] 8Selecting previously unselected package node-pkg-dir.
Preparing to unpack .../233-node-pkg-dir_5.0.0-2_all.deb ...
Unpacking node-pkg-dir (5.0.0-2) ...
Selecting previously unselected package node-find-cache-dir.
Preparing to unpack .../234-node-find-cache-dir_3.3.2+~3.2.1-1_all.deb ...
Unpacking node-find-cache-dir (3.3.2+~3.2.1-1) ...
Selecting previously unselected package node-signal-exit.
Preparing to unpack .../235-node-signal-exit_4.1.0-7_all.deb ...
Unpacking node-signal-exit (4.1.0-7) ...
Selecting previously unselected package node-foreground-child.
Preparing to unpack .../236-node-foreground-child_3.1.1-2_all.deb ...
Unpacking node-foreground-child (3.1.1-2) ...
Selecting previously unselected package node-is-stream.
Preparing to unpack .../237-node-is-stream_3.0.0-4_all.deb ...
Unpacking node-is-stream (3.0.0-4) ...
Selecting previously unselected package node-is-windows.
Preparing to unpack .../238-node-is-windows_1.0.2+~cs1.0.0-1_all.deb ...
Unpacking node-is-windows (1.0.2+~cs1.0.0-1) ...
Selecting previously unselected package node-ampproject-remapping.
Preparing to unpack .../239-node-ampproject-remapping_2.2.0+~cs5.15.37-1_all.deb ...
Unpacking node-ampproject-remapping (2.2.0+~cs5.15.37-1) ...
Selecting previously unselected package node-sprintf-js.
Preparing to unpack .../240-node-sprintf-js_1.1.2+ds1+~1.1.2-1_all.deb ...
Unpacking node-sprintf-js (1.1.2+ds1+~1.1.2-1) ...
Selecting previously unselected package node-argparse.
Preparing to unpack .../241-node-argparse_2.0.1-2_all.deb ...
Unpacking node-argparse (2.0.1-2) ...
Selecting previously unselected package node-js-yaml.
Preparing to unpack .../242-node-js-yaml_4.1.0+dfsg+~4.0.5-7_all.deb ...
Unpacking node-js-yaml (4.1.0+dfsg+~4.0.5-7) ...
Selecting previously unselected package node-nopt.
Preparing to unpack .../243-node-nopt_5.0.0-4_all.deb ...
7[50;0f[42m[30mProgress: [ 23%][49m[39m [█████████████████▉                                                            ] 8Unpacking node-nopt (5.0.0-4) ...
Selecting previously unselected package node-npm-run-path.
Preparing to unpack .../244-node-npm-run-path_5.1.0+~4.0.0-8_all.deb ...
Unpacking node-npm-run-path (5.1.0+~4.0.0-8) ...
Selecting previously unselected package node-shebang-regex.
Preparing to unpack .../245-node-shebang-regex_3.0.0-2_all.deb ...
Unpacking node-shebang-regex (3.0.0-2) ...
Selecting previously unselected package node-shebang-command.
Preparing to unpack .../246-node-shebang-command_2.0.0-1_all.deb ...
Unpacking node-shebang-command (2.0.0-1) ...
Selecting previously unselected package node-strip-bom.
Preparing to unpack .../247-node-strip-bom_4.0.0-2_all.deb ...
Unpacking node-strip-bom (4.0.0-2) ...
Selecting previously unselected package node-has-flag.
Preparing to unpack .../248-node-has-flag_5.0.1-1_all.deb ...
Unpacking node-has-flag (5.0.1-1) ...
Selecting previously unselected package node-supports-color.
Preparing to unpack .../249-node-supports-color_8.1.1+~8.1.1-1_all.deb ...
Unpacking node-supports-color (8.1.1+~8.1.1-1) ...
Selecting previously unselected package node-util.
Preparing to unpack .../250-node-util_0.12.5+~1.0.10-1_all.deb ...
Unpacking node-util (0.12.5+~1.0.10-1) ...
Selecting previously unselected package node-assert.
Preparing to unpack .../251-node-assert_2.0.0+~cs3.9.8-2_all.deb ...
Unpacking node-assert (2.0.0+~cs3.9.8-2) ...
Selecting previously unselected package node-babel-plugin-add-module-exports.
Preparing to unpack .../252-node-babel-plugin-add-module-exports_1.0.4+dfsg1~cs5.8.0-4_all.deb ...
Unpacking node-babel-plugin-add-module-exports (1.0.4+dfsg1~cs5.8.0-4) ...
Selecting previously unselected package node-regenerator-runtime.
Preparing to unpack .../253-node-regenerator-runtime_0.15.2+~0.10.8-1_all.deb ...
Unpacking node-regenerator-runtime (0.15.2+~0.10.8-1) ...
Selecting previously unselected package node-babel7-runtime.
Preparing to unpack .../254-node-babel7-runtime_7.20.15+ds1+~cs214.269.168-7_all.deb ...
7[50;0f[42m[30mProgress: [ 24%][49m[39m [██████████████████▊                                                           ] 8Unpacking node-babel7-runtime (7.20.15+ds1+~cs214.269.168-7) ...
Selecting previously unselected package node-babel-helper-define-polyfill-provider.
Preparing to unpack .../255-node-babel-helper-define-polyfill-provider_0.3.3~0~20220913+ds1-1_all.deb ...
Unpacking node-babel-helper-define-polyfill-provider (0.3.3~0~20220913+ds1-1) ...
Selecting previously unselected package node-babel-plugin-polyfill-corejs2.
Preparing to unpack .../256-node-babel-plugin-polyfill-corejs2_0.3.3~0~20220913+ds1-1_all.deb ...
Unpacking node-babel-plugin-polyfill-corejs2 (0.3.3~0~20220913+ds1-1) ...
Selecting previously unselected package node-caniuse-lite.
Preparing to unpack .../257-node-caniuse-lite_1.0.30001620+dfsg+~1.0.5-2_all.deb ...
Unpacking node-caniuse-lite (1.0.30001620+dfsg+~1.0.5-2) ...
Selecting previously unselected package node-electron-to-chromium.
Preparing to unpack .../258-node-electron-to-chromium_1.4.773-1_all.deb ...
Unpacking node-electron-to-chromium (1.4.773-1) ...
Selecting previously unselected package node-picocolors.
Preparing to unpack .../259-node-picocolors_1.0.0-4_all.deb ...
Unpacking node-picocolors (1.0.0-4) ...
Selecting previously unselected package node-browserslist.
Preparing to unpack .../260-node-browserslist_4.23.0+~cs6.1.32-1_all.deb ...
Unpacking node-browserslist (4.23.0+~cs6.1.32-1) ...
Selecting previously unselected package node-core-js-compat.
Preparing to unpack .../261-node-core-js-compat_3.33.2-1build2_all.deb ...
Unpacking node-core-js-compat (3.33.2-1build2) ...
Selecting previously unselected package node-babel-plugin-polyfill-corejs3.
Preparing to unpack .../262-node-babel-plugin-polyfill-corejs3_0.6.0~0~20220913+ds1-1_all.deb ...
Unpacking node-babel-plugin-polyfill-corejs3 (0.6.0~0~20220913+ds1-1) ...
Selecting previously unselected package node-babel-plugin-polyfill-regenerator.
Preparing to unpack .../263-node-babel-plugin-polyfill-regenerator_0.4.1~0~20220913+ds1-1_all.deb ...
Unpacking node-babel-plugin-polyfill-regenerator (0.4.1~0~20220913+ds1-1) ...
Selecting previously unselected package node-color-name.
Preparing to unpack .../264-node-color-name_1.1.4+~1.1.1-2_all.deb ...
Unpacking node-color-name (1.1.4+~1.1.1-2) ...
7[50;0f[42m[30mProgress: [ 25%][49m[39m [███████████████████▌                                                          ] 8Selecting previously unselected package node-color-convert.
Preparing to unpack .../265-node-color-convert_2.0.1+~cs2.0.0-2_all.deb ...
Unpacking node-color-convert (2.0.1+~cs2.0.0-2) ...
Selecting previously unselected package node-ansi-styles.
Preparing to unpack .../266-node-ansi-styles_6.2.1-3_all.deb ...
Unpacking node-ansi-styles (6.2.1-3) ...
Selecting previously unselected package node-chalk.
Preparing to unpack .../267-node-chalk_5.3.0-1build1_all.deb ...
Unpacking node-chalk (5.3.0-1build1) ...
Selecting previously unselected package node-for-in.
Preparing to unpack .../268-node-for-in_1.0.2-4_all.deb ...
Unpacking node-for-in (1.0.2-4) ...
Selecting previously unselected package node-for-own.
Preparing to unpack .../269-node-for-own_1.0.0-3_all.deb ...
Unpacking node-for-own (1.0.0-3) ...
Selecting previously unselected package node-is-plain-object.
Preparing to unpack .../270-node-is-plain-object_5.0.0-7_all.deb ...
Unpacking node-is-plain-object (5.0.0-7) ...
Selecting previously unselected package node-is-extendable.
Preparing to unpack .../271-node-is-extendable_1.0.1-3_all.deb ...
Unpacking node-is-extendable (1.0.1-3) ...
Selecting previously unselected package node-clone-deep.
Preparing to unpack .../272-node-clone-deep_4.0.1+~cs7.0.2-1_all.deb ...
Unpacking node-clone-deep (4.0.1+~cs7.0.2-1) ...
Selecting previously unselected package node-commander.
Preparing to unpack .../273-node-commander_9.4.1-1_all.deb ...
Unpacking node-commander (9.4.1-1) ...
Selecting previously unselected package node-core-js.
Preparing to unpack .../274-node-core-js_3.33.2-1build2_all.deb ...
Unpacking node-core-js (3.33.2-1build2) ...
Selecting previously unselected package node-core-js-pure.
Preparing to unpack .../275-node-core-js-pure_3.33.2-1build2_all.deb ...
7[50;0f[42m[30mProgress: [ 26%][49m[39m [████████████████████▎                                                         ] 8Unpacking node-core-js-pure (3.33.2-1build2) ...
Selecting previously unselected package node-fs-readdir-recursive.
Preparing to unpack .../276-node-fs-readdir-recursive_1.1.0+~1.1.0-1_all.deb ...
Unpacking node-fs-readdir-recursive (1.1.0+~1.1.0-1) ...
Selecting previously unselected package node-js-tokens.
Preparing to unpack .../277-node-js-tokens_8.0.0-2_all.deb ...
Unpacking node-js-tokens (8.0.0-2) ...
Selecting previously unselected package node-jsesc.
Preparing to unpack .../278-node-jsesc_3.0.2+~3.0.1-1_all.deb ...
Unpacking node-jsesc (3.0.2+~3.0.1-1) ...
Selecting previously unselected package node-json5.
Preparing to unpack .../279-node-json5_2.2.3+dfsg-1build1_all.deb ...
Unpacking node-json5 (2.2.3+dfsg-1build1) ...
Selecting previously unselected package node-quick-lru.
Preparing to unpack .../280-node-quick-lru_6.1.1-4_all.deb ...
Unpacking node-quick-lru (6.1.1-4) ...
Selecting previously unselected package node-regenerator-transform.
Preparing to unpack .../281-node-regenerator-transform_0.15.2+~0.10.8-1_all.deb ...
Unpacking node-regenerator-transform (0.15.2+~0.10.8-1) ...
Selecting previously unselected package node-regjsgen.
Preparing to unpack .../282-node-regjsgen_0.7.1+ds-1_all.deb ...
Unpacking node-regjsgen (0.7.1+ds-1) ...
Selecting previously unselected package node-regjsparser.
Preparing to unpack .../283-node-regjsparser_0.9.1+ds-2_all.deb ...
Unpacking node-regjsparser (0.9.1+ds-2) ...
Selecting previously unselected package node-unicode-canonical-property-names-ecmascript.
Preparing to unpack .../284-node-unicode-canonical-property-names-ecmascript_2.0.0-2_all.deb ...
Unpacking node-unicode-canonical-property-names-ecmascript (2.0.0-2) ...
Selecting previously unselected package node-unicode-property-aliases-ecmascript.
Preparing to unpack .../285-node-unicode-property-aliases-ecmascript_2.1.0+ds-1_all.deb ...
Unpacking node-unicode-property-aliases-ecmascript (2.1.0+ds-1) ...
7[50;0f[42m[30mProgress: [ 27%][49m[39m [█████████████████████                                                         ] 8Selecting previously unselected package node-unicode-match-property-ecmascript.
Preparing to unpack .../286-node-unicode-match-property-ecmascript_2.0.0-2_all.deb ...
Unpacking node-unicode-match-property-ecmascript (2.0.0-2) ...
Selecting previously unselected package node-unicode-match-property-value-ecmascript.
Preparing to unpack .../287-node-unicode-match-property-value-ecmascript_2.1.0+ds-1_all.deb ...
Unpacking node-unicode-match-property-value-ecmascript (2.1.0+ds-1) ...
Selecting previously unselected package node-regexpu-core.
Preparing to unpack .../288-node-regexpu-core_5.2.2-3_all.deb ...
Unpacking node-regexpu-core (5.2.2-3) ...
Selecting previously unselected package node-source-map-support.
Preparing to unpack .../289-node-source-map-support_0.5.21+ds+~0.5.4-1_all.deb ...
Unpacking node-source-map-support (0.5.21+ds+~0.5.4-1) ...
Selecting previously unselected package node-to-fast-properties.
Preparing to unpack .../290-node-to-fast-properties_3.0.1-3_all.deb ...
Unpacking node-to-fast-properties (3.0.1-3) ...
Selecting previously unselected package node-v8flags.
Preparing to unpack .../291-node-v8flags_3.2.0+~3.1.1-1_all.deb ...
Unpacking node-v8flags (3.2.0+~3.1.1-1) ...
Selecting previously unselected package node-babel7.
Preparing to unpack .../292-node-babel7_7.20.15+ds1+~cs214.269.168-7_all.deb ...
Unpacking node-babel7 (7.20.15+ds1+~cs214.269.168-7) ...
Selecting previously unselected package node-is-arrayish.
Preparing to unpack .../293-node-is-arrayish_0.3.2-3_all.deb ...
Unpacking node-is-arrayish (0.3.2-3) ...
Selecting previously unselected package node-error-ex.
Preparing to unpack .../294-node-error-ex_1.3.2-4_all.deb ...
Unpacking node-error-ex (1.3.2-4) ...
Selecting previously unselected package node-json-parse-better-errors.
Preparing to unpack .../295-node-json-parse-better-errors_1.0.2+~cs3.3.1-3_all.deb ...
Unpacking node-json-parse-better-errors (1.0.2+~cs3.3.1-3) ...
Selecting previously unselected package node-parse-json.
Preparing to unpack .../296-node-parse-json_5.2.0+~cs5.1.7-2_all.deb ...
7[50;0f[42m[30mProgress: [ 28%][49m[39m [█████████████████████▊                                                        ] 8Unpacking node-parse-json (5.2.0+~cs5.1.7-2) ...
Selecting previously unselected package node-hosted-git-info.
Preparing to unpack .../297-node-hosted-git-info_6.1.1-2_all.deb ...
Unpacking node-hosted-git-info (6.1.1-2) ...
Selecting previously unselected package node-spdx-license-ids.
Preparing to unpack .../298-node-spdx-license-ids_3.0.12-1_all.deb ...
Unpacking node-spdx-license-ids (3.0.12-1) ...
Selecting previously unselected package node-spdx-exceptions.
Preparing to unpack .../299-node-spdx-exceptions_2.3.0-2_all.deb ...
Unpacking node-spdx-exceptions (2.3.0-2) ...
Selecting previously unselected package node-spdx-expression-parse.
Preparing to unpack .../300-node-spdx-expression-parse_3.0.1+~3.0.1-1_all.deb ...
Unpacking node-spdx-expression-parse (3.0.1+~3.0.1-1) ...
Selecting previously unselected package node-spdx-correct.
Preparing to unpack .../301-node-spdx-correct_3.1.1-2_all.deb ...
Unpacking node-spdx-correct (3.1.1-2) ...
Selecting previously unselected package node-validate-npm-package-license.
Preparing to unpack .../302-node-validate-npm-package-license_3.0.4-2_all.deb ...
Unpacking node-validate-npm-package-license (3.0.4-2) ...
Selecting previously unselected package node-normalize-package-data.
Preparing to unpack .../303-node-normalize-package-data_4.0.1+~2.4.1-1_all.deb ...
Unpacking node-normalize-package-data (4.0.1+~2.4.1-1) ...
Selecting previously unselected package node-read-pkg.
Preparing to unpack .../304-node-read-pkg_5.2.0-2_all.deb ...
Unpacking node-read-pkg (5.2.0-2) ...
Selecting previously unselected package node-uuid.
Preparing to unpack .../305-node-uuid_8.3.2+~8.3.4-1_all.deb ...
Unpacking node-uuid (8.3.2+~8.3.4-1) ...
Selecting previously unselected package node-isexe.
Preparing to unpack .../306-node-isexe_2.0.0+~2.0.1-5_all.deb ...
Unpacking node-isexe (2.0.0+~2.0.1-5) ...
7[50;0f[42m[30mProgress: [ 29%][49m[39m [██████████████████████▌                                                       ] 8Selecting previously unselected package node-which.
Preparing to unpack .../307-node-which_2.0.2+~cs1.3.2-3_all.deb ...
Unpacking node-which (2.0.2+~cs1.3.2-3) ...
Selecting previously unselected package node-is-typedarray.
Preparing to unpack .../308-node-is-typedarray_1.0.0-4_all.deb ...
Unpacking node-is-typedarray (1.0.0-4) ...
Selecting previously unselected package node-typedarray-to-buffer.
Preparing to unpack .../309-node-typedarray-to-buffer_4.0.0-2_all.deb ...
Unpacking node-typedarray-to-buffer (4.0.0-2) ...
Selecting previously unselected package node-write-file-atomic.
Preparing to unpack .../310-node-write-file-atomic_4.0.2+~4.0.0-2_all.deb ...
Unpacking node-write-file-atomic (4.0.2+~4.0.0-2) ...
Selecting previously unselected package node-slice-ansi.
Preparing to unpack .../311-node-slice-ansi_5.0.0+~cs9.0.0-5_all.deb ...
Unpacking node-slice-ansi (5.0.0+~cs9.0.0-5) ...
Selecting previously unselected package node-ansi-regex.
Preparing to unpack .../312-node-ansi-regex_5.0.1-1_all.deb ...
Unpacking node-ansi-regex (5.0.1-1) ...
Selecting previously unselected package node-strip-ansi.
Preparing to unpack .../313-node-strip-ansi_6.0.1-2_all.deb ...
Unpacking node-strip-ansi (6.0.1-2) ...
Selecting previously unselected package node-clone.
Preparing to unpack .../314-node-clone_2.1.2+~2.1.2-1_all.deb ...
Unpacking node-clone (2.1.2+~2.1.2-1) ...
Selecting previously unselected package node-defaults.
Preparing to unpack .../315-node-defaults_1.0.4+~1.0.3-1_all.deb ...
Unpacking node-defaults (1.0.4+~1.0.3-1) ...
Selecting previously unselected package node-wcwidth.js.
Preparing to unpack .../316-node-wcwidth.js_1.0.2-2_all.deb ...
Unpacking node-wcwidth.js (1.0.2-2) ...
Selecting previously unselected package node-string-width.
Preparing to unpack .../317-node-string-width_4.2.3+~cs13.2.3-1_all.deb ...
Unpacking node-string-width (4.2.3+~cs13.2.3-1) ...
7[50;0f[42m[30mProgress: [ 30%][49m[39m [███████████████████████▍                                                      ] 8Selecting previously unselected package node-wrap-ansi.
Preparing to unpack .../318-node-wrap-ansi_8.0.1+~8.0.1-3_all.deb ...
Unpacking node-wrap-ansi (8.0.1+~8.0.1-3) ...
Selecting previously unselected package node-cliui.
Preparing to unpack .../319-node-cliui_7.0.4+repack+~cs3.1.0-4_all.deb ...
Unpacking node-cliui (7.0.4+repack+~cs3.1.0-4) ...
Selecting previously unselected package node-get-caller-file.
Preparing to unpack .../320-node-get-caller-file_2.0.5+~cs1.1.1-4_all.deb ...
Unpacking node-get-caller-file (2.0.5+~cs1.1.1-4) ...
Selecting previously unselected package node-require-directory.
Preparing to unpack .../321-node-require-directory_2.1.1+~2.1.2-1_all.deb ...
Unpacking node-require-directory (2.1.1+~2.1.2-1) ...
Selecting previously unselected package node-y18n.
Preparing to unpack .../322-node-y18n_5.0.8+~5.0.0-3_all.deb ...
Unpacking node-y18n (5.0.8+~5.0.0-3) ...
Selecting previously unselected package node-camelcase.
Preparing to unpack .../323-node-camelcase_7.0.0-3_all.deb ...
Unpacking node-camelcase (7.0.0-3) ...
Selecting previously unselected package node-yargs-parser.
Preparing to unpack .../324-node-yargs-parser_21.1.1+~21.0.0-4_all.deb ...
Unpacking node-yargs-parser (21.1.1+~21.0.0-4) ...
Selecting previously unselected package node-yargs.
Preparing to unpack .../325-node-yargs_16.2.0+~16.0.4-7_all.deb ...
Unpacking node-yargs (16.2.0+~16.0.4-7) ...
Selecting previously unselected package node-istanbul.
Preparing to unpack .../326-node-istanbul_0.4.5+repack10+~cs98.25.59-2_all.deb ...
Unpacking node-istanbul (0.4.5+repack10+~cs98.25.59-2) ...
Selecting previously unselected package node-through.
Preparing to unpack .../327-node-through_2.3.8+~cs0.0.30-1_all.deb ...
Unpacking node-through (2.3.8+~cs0.0.30-1) ...
Selecting previously unselected package node-resumer.
Preparing to unpack .../328-node-resumer_0.0.0-6_all.deb ...
7[50;0f[42m[30mProgress: [ 31%][49m[39m [████████████████████████▏                                                     ] 8Unpacking node-resumer (0.0.0-6) ...
Selecting previously unselected package node-tape.
Preparing to unpack .../329-node-tape_5.6.1+~cs8.20.19-2_all.deb ...
Unpacking node-tape (5.6.1+~cs8.20.19-2) ...
Selecting previously unselected package node-deep-equal.
Preparing to unpack .../330-node-deep-equal_2.2.3+~cs43.15.94-1_all.deb ...
Unpacking node-deep-equal (2.2.3+~cs43.15.94-1) ...
Selecting previously unselected package libjs-util.
Preparing to unpack .../331-libjs-util_0.12.5+~1.0.10-1_all.deb ...
Unpacking libjs-util (0.12.5+~1.0.10-1) ...
Selecting previously unselected package libnet-http-perl.
Preparing to unpack .../332-libnet-http-perl_6.23-1_all.deb ...
Unpacking libnet-http-perl (6.23-1) ...
Selecting previously unselected package libtry-tiny-perl.
Preparing to unpack .../333-libtry-tiny-perl_0.31-2_all.deb ...
Unpacking libtry-tiny-perl (0.31-2) ...
Selecting previously unselected package libwww-robotrules-perl.
Preparing to unpack .../334-libwww-robotrules-perl_6.02-1_all.deb ...
Unpacking libwww-robotrules-perl (6.02-1) ...
Selecting previously unselected package libwww-perl.
Preparing to unpack .../335-libwww-perl_6.77-1_all.deb ...
Unpacking libwww-perl (6.77-1) ...
Selecting previously unselected package liblwp-protocol-https-perl.
Preparing to unpack .../336-liblwp-protocol-https-perl_6.14-1_all.deb ...
Unpacking liblwp-protocol-https-perl (6.14-1) ...
Selecting previously unselected package libnet-smtp-ssl-perl.
Preparing to unpack .../337-libnet-smtp-ssl-perl_1.04-2_all.deb ...
Unpacking libnet-smtp-ssl-perl (1.04-2) ...
Selecting previously unselected package libmailtools-perl.
Preparing to unpack .../338-libmailtools-perl_2.21-3_all.deb ...
Unpacking libmailtools-perl (2.21-3) ...
7[50;0f[42m[30mProgress: [ 32%][49m[39m [████████████████████████▉                                                     ] 8Selecting previously unselected package libxml-parser-perl.
Preparing to unpack .../339-libxml-parser-perl_2.47-1build3_amd64.deb ...
Unpacking libxml-parser-perl (2.47-1build3) ...
Selecting previously unselected package libxml-twig-perl.
Preparing to unpack .../340-libxml-twig-perl_1%3a3.52-3_all.deb ...
Unpacking libxml-twig-perl (1:3.52-3) ...
Selecting previously unselected package libnet-dbus-perl.
Preparing to unpack .../341-libnet-dbus-perl_1.2.0-2build3_amd64.deb ...
Unpacking libnet-dbus-perl (1.2.0-2build3) ...
Selecting previously unselected package libssl-dev:amd64.
Preparing to unpack .../342-libssl-dev_3.3.1-2ubuntu2.1_amd64.deb ...
Unpacking libssl-dev:amd64 (3.3.1-2ubuntu2.1) ...
Selecting previously unselected package libuv1-dev:amd64.
Preparing to unpack .../343-libuv1-dev_1.48.0-5_amd64.deb ...
Unpacking libuv1-dev:amd64 (1.48.0-5) ...
Selecting previously unselected package libnode-dev.
Preparing to unpack .../344-libnode-dev_20.16.0+dfsg-1ubuntu1_amd64.deb ...
Unpacking libnode-dev (20.16.0+dfsg-1ubuntu1) ...
Selecting previously unselected package libnotify4:amd64.
Preparing to unpack .../345-libnotify4_0.8.3-1build2_amd64.deb ...
Unpacking libnotify4:amd64 (0.8.3-1build2) ...
Selecting previously unselected package libnotify-bin.
Preparing to unpack .../346-libnotify-bin_0.8.3-1build2_amd64.deb ...
Unpacking libnotify-bin (0.8.3-1build2) ...
Selecting previously unselected package libre2-11:amd64.
Preparing to unpack .../347-libre2-11_20240501-3build1_amd64.deb ...
Unpacking libre2-11:amd64 (20240501-3build1) ...
Selecting previously unselected package libsm6:amd64.
Preparing to unpack .../348-libsm6_2%3a1.2.3-1build3_amd64.deb ...
Unpacking libsm6:amd64 (2:1.2.3-1build3) ...
Selecting previously unselected package libtie-ixhash-perl.
Preparing to unpack .../349-libtie-ixhash-perl_1.23-4_all.deb ...
7[50;0f[42m[30mProgress: [ 33%][49m[39m [█████████████████████████▊                                                    ] 8Unpacking libtie-ixhash-perl (1.23-4) ...
Selecting previously unselected package libx11-protocol-perl.
Preparing to unpack .../350-libx11-protocol-perl_0.56-9_all.deb ...
Unpacking libx11-protocol-perl (0.56-9) ...
Selecting previously unselected package libxt6t64:amd64.
Preparing to unpack .../351-libxt6t64_1%3a1.2.1-1.2build1_amd64.deb ...
Unpacking libxt6t64:amd64 (1:1.2.1-1.2build1) ...
Selecting previously unselected package libxmu6:amd64.
Preparing to unpack .../352-libxmu6_2%3a1.1.3-3build2_amd64.deb ...
Unpacking libxmu6:amd64 (2:1.1.3-3build2) ...
Selecting previously unselected package libxaw7:amd64.
Preparing to unpack .../353-libxaw7_2%3a1.0.14-1build2_amd64.deb ...
Unpacking libxaw7:amd64 (2:1.0.14-1build2) ...
Selecting previously unselected package libxcb-shape0:amd64.
Preparing to unpack .../354-libxcb-shape0_1.17.0-2_amd64.deb ...
Unpacking libxcb-shape0:amd64 (1.17.0-2) ...
Selecting previously unselected package libxcomposite1:amd64.
Preparing to unpack .../355-libxcomposite1_1%3a0.4.5-1build3_amd64.deb ...
Unpacking libxcomposite1:amd64 (1:0.4.5-1build3) ...
Selecting previously unselected package libxrender1:amd64.
Preparing to unpack .../356-libxrender1_1%3a0.9.10-1.1build1_amd64.deb ...
Unpacking libxrender1:amd64 (1:0.9.10-1.1build1) ...
Selecting previously unselected package libxcursor1:amd64.
Preparing to unpack .../357-libxcursor1_1%3a1.2.2-1_amd64.deb ...
Unpacking libxcursor1:amd64 (1:1.2.2-1) ...
Selecting previously unselected package libxft2:amd64.
Preparing to unpack .../358-libxft2_2.3.6-1build1_amd64.deb ...
Unpacking libxft2:amd64 (2.3.6-1build1) ...
Selecting previously unselected package libxi6:amd64.
Preparing to unpack .../359-libxi6_2%3a1.8.2-1_amd64.deb ...
Unpacking libxi6:amd64 (2:1.8.2-1) ...
7[50;0f[42m[30mProgress: [ 34%][49m[39m [██████████████████████████▌                                                   ] 8Selecting previously unselected package libxinerama1:amd64.
Preparing to unpack .../360-libxinerama1_2%3a1.1.4-3build1_amd64.deb ...
Unpacking libxinerama1:amd64 (2:1.1.4-3build1) ...
Selecting previously unselected package libxkbfile1:amd64.
Preparing to unpack .../361-libxkbfile1_1%3a1.1.0-1build4_amd64.deb ...
Unpacking libxkbfile1:amd64 (1:1.1.0-1build4) ...
Selecting previously unselected package libxml-xpathengine-perl.
Preparing to unpack .../362-libxml-xpathengine-perl_0.14-2_all.deb ...
Unpacking libxml-xpathengine-perl (0.14-2) ...
Selecting previously unselected package libxrandr2:amd64.
Preparing to unpack .../363-libxrandr2_2%3a1.5.4-1_amd64.deb ...
Unpacking libxrandr2:amd64 (2:1.5.4-1) ...
Selecting previously unselected package libxtst6:amd64.
Preparing to unpack .../364-libxtst6_2%3a1.2.3-1.1build1_amd64.deb ...
Unpacking libxtst6:amd64 (2:1.2.3-1.1build1) ...
Selecting previously unselected package libxv1:amd64.
Preparing to unpack .../365-libxv1_2%3a1.0.11-1.1build1_amd64.deb ...
Unpacking libxv1:amd64 (2:1.0.11-1.1build1) ...
Selecting previously unselected package libxxf86dga1:amd64.
Preparing to unpack .../366-libxxf86dga1_2%3a1.1.5-1build1_amd64.deb ...
Unpacking libxxf86dga1:amd64 (2:1.1.5-1build1) ...
Selecting previously unselected package luit.
Preparing to unpack .../367-luit_2.0.20221028-1_amd64.deb ...
Adding 'diversion of /usr/bin/luit to /usr/bin/luit.x11-utils by luit'
Adding 'diversion of /usr/share/man/man1/luit.1.gz to /usr/share/man/man1/luit.x11-utils.1.gz by luit'
Unpacking luit (2.0.20221028-1) ...
Selecting previously unselected package mesa-vulkan-drivers:amd64.
Preparing to unpack .../368-mesa-vulkan-drivers_24.2.8-1ubuntu1~24.10.1_amd64.deb ...
Unpacking mesa-vulkan-drivers:amd64 (24.2.8-1ubuntu1~24.10.1) ...
Selecting previously unselected package node-agent-base.
Preparing to unpack .../369-node-agent-base_7.1.1~0~2024040606-4_all.deb ...
Unpacking node-agent-base (7.1.1~0~2024040606-4) ...
Selecting previously unselected package node-ajv-keywords.
Preparing to unpack .../370-node-ajv-keywords_5.1.0-4_all.deb ...
7[50;0f[42m[30mProgress: [ 35%][49m[39m [███████████████████████████▎                                                  ] 8Unpacking node-ajv-keywords (5.1.0-4) ...
Selecting previously unselected package node-ansi-escapes.
Preparing to unpack .../371-node-ansi-escapes_5.0.0+really.4.3.1-1_all.deb ...
Unpacking node-ansi-escapes (5.0.0+really.4.3.1-1) ...
Selecting previously unselected package node-aproba.
Preparing to unpack .../372-node-aproba_2.0.0-3_all.deb ...
Unpacking node-aproba (2.0.0-3) ...
Selecting previously unselected package node-delegates.
Preparing to unpack .../373-node-delegates_1.0.0-3_all.deb ...
Unpacking node-delegates (1.0.0-3) ...
Selecting previously unselected package node-are-we-there-yet.
Preparing to unpack .../374-node-are-we-there-yet_3.0.1+~1.1.0-1_all.deb ...
Unpacking node-are-we-there-yet (3.0.1+~1.1.0-1) ...
Selecting previously unselected package node-async-each.
Preparing to unpack .../375-node-async-each_1.0.3-3_all.deb ...
Unpacking node-async-each (1.0.3-3) ...
Selecting previously unselected package node-auto-bind.
Preparing to unpack .../376-node-auto-bind_4.0.0-2_all.deb ...
Unpacking node-auto-bind (4.0.0-2) ...
Selecting previously unselected package node-babel-plugin-lodash.
Preparing to unpack .../377-node-babel-plugin-lodash_3.3.4+~cs2.0.1-7_all.deb ...
Unpacking node-babel-plugin-lodash (3.3.4+~cs2.0.1-7) ...
Selecting previously unselected package node-object-visit.
Preparing to unpack .../378-node-object-visit_1.0.1-5_all.deb ...
Unpacking node-object-visit (1.0.1-5) ...
Selecting previously unselected package node-map-visit.
Preparing to unpack .../379-node-map-visit_1.0.0-4_all.deb ...
Unpacking node-map-visit (1.0.0-4) ...
Selecting previously unselected package node-collection-visit.
Preparing to unpack .../380-node-collection-visit_1.0.0-4_all.deb ...
Unpacking node-collection-visit (1.0.0-4) ...
Selecting previously unselected package node-get-value.
Preparing to unpack .../381-node-get-value_1%3a3.0.1-4_all.deb ...
7[50;0f[42m[30mProgress: [ 36%][49m[39m [████████████████████████████                                                  ] 8Unpacking node-get-value (1:3.0.1-4) ...
Selecting previously unselected package node-sellside-emitter.
Preparing to unpack .../382-node-sellside-emitter_1.2.1-3_all.deb ...
Unpacking node-sellside-emitter (1.2.1-3) ...
Selecting previously unselected package node-is-primitive.
Preparing to unpack .../383-node-is-primitive_3.0.1-3_all.deb ...
Unpacking node-is-primitive (3.0.1-3) ...
Selecting previously unselected package node-set-value.
Preparing to unpack .../384-node-set-value_4.1.0+~4.0.1-2_all.deb ...
Unpacking node-set-value (4.1.0+~4.0.1-2) ...
Selecting previously unselected package node-union-value.
Preparing to unpack .../385-node-union-value_2.0.1-4_all.deb ...
Unpacking node-union-value (2.0.1-4) ...
Selecting previously unselected package node-has-values.
Preparing to unpack .../386-node-has-values_2.0.1-4_all.deb ...
Unpacking node-has-values (2.0.1-4) ...
Selecting previously unselected package node-has-value.
Preparing to unpack .../387-node-has-value_2.0.2-4_all.deb ...
Unpacking node-has-value (2.0.2-4) ...
Selecting previously unselected package node-unset-value.
Preparing to unpack .../388-node-unset-value_2.0.1-1_all.deb ...
Unpacking node-unset-value (2.0.1-1) ...
Selecting previously unselected package node-cache-base.
Preparing to unpack .../389-node-cache-base_4.0.2-1_all.deb ...
Unpacking node-cache-base (4.0.2-1) ...
Selecting previously unselected package node-mixin-deep.
Preparing to unpack .../390-node-mixin-deep_2.0.1-3_all.deb ...
Unpacking node-mixin-deep (2.0.1-3) ...
Selecting previously unselected package node-pascalcase.
Preparing to unpack .../391-node-pascalcase_1.0.0-1_all.deb ...
Unpacking node-pascalcase (1.0.0-1) ...
7[50;0f[42m[30mProgress: [ 37%][49m[39m [████████████████████████████▉                                                 ] 8Selecting previously unselected package node-base.
Preparing to unpack .../392-node-base_3.0.0-3_all.deb ...
Unpacking node-base (3.0.0-3) ...
Selecting previously unselected package node-base64-js.
Preparing to unpack .../393-node-base64-js_1.5.1+dfsg+~1.3.0-2_all.deb ...
Unpacking node-base64-js (1.5.1+dfsg+~1.3.0-2) ...
Selecting previously unselected package node-binary-extensions.
Preparing to unpack .../394-node-binary-extensions_2.2.0-2_all.deb ...
Unpacking node-binary-extensions (2.2.0-2) ...
Selecting previously unselected package node-builtins.
Preparing to unpack .../395-node-builtins_5.0.1-1_all.deb ...
Unpacking node-builtins (5.0.1-1) ...
Selecting previously unselected package node-chownr.
Preparing to unpack .../396-node-chownr_2.0.0-3_all.deb ...
Unpacking node-chownr (2.0.0-3) ...
Selecting previously unselected package node-iconv-lite.
Preparing to unpack .../397-node-iconv-lite_0.6.3-3_all.deb ...
Unpacking node-iconv-lite (0.6.3-3) ...
Selecting previously unselected package node-encoding.
Preparing to unpack .../398-node-encoding_0.1.13-2_all.deb ...
Unpacking node-encoding (0.1.13-2) ...
Selecting previously unselected package node-jsonparse.
Preparing to unpack .../399-node-jsonparse_1.3.1-10_all.deb ...
Unpacking node-jsonparse (1.3.1-10) ...
Selecting previously unselected package node-yallist.
Preparing to unpack .../400-node-yallist_4.0.0+~4.0.1-1_all.deb ...
Unpacking node-yallist (4.0.0+~4.0.1-1) ...
Selecting previously unselected package node-minipass.
Preparing to unpack .../401-node-minipass_5.0.0+~cs10.3.21-2_all.deb ...
Unpacking node-minipass (5.0.0+~cs10.3.21-2) ...
Selecting previously unselected package node-iferr.
Preparing to unpack .../402-node-iferr_1.0.2+~1.0.2-1_all.deb ...7[50;0f[42m[30mProgress: [ 38%][49m[39m [█████████████████████████████▋                                                ] 8
Unpacking node-iferr (1.0.2+~1.0.2-1) ...
Selecting previously unselected package node-fs-write-stream-atomic.
Preparing to unpack .../403-node-fs-write-stream-atomic_1.0.10-6_all.deb ...
Unpacking node-fs-write-stream-atomic (1.0.10-6) ...
Selecting previously unselected package node-run-queue.
Preparing to unpack .../404-node-run-queue_2.0.0-3_all.deb ...
Unpacking node-run-queue (2.0.0-3) ...
Selecting previously unselected package node-copy-concurrently.
Preparing to unpack .../405-node-copy-concurrently_1.0.5-9_all.deb ...
Unpacking node-copy-concurrently (1.0.5-9) ...
Selecting previously unselected package node-move-concurrently.
Preparing to unpack .../406-node-move-concurrently_1.0.1-5_all.deb ...
Unpacking node-move-concurrently (1.0.1-5) ...
Selecting previously unselected package node-promise-inflight.
Preparing to unpack .../407-node-promise-inflight_1.0.1+~1.0.0-1_all.deb ...
Unpacking node-promise-inflight (1.0.1+~1.0.0-1) ...
Selecting previously unselected package node-ssri.
Preparing to unpack .../408-node-ssri_9.0.1-3_all.deb ...
Unpacking node-ssri (9.0.1-3) ...
Selecting previously unselected package node-unique-filename.
Preparing to unpack .../409-node-unique-filename_1.1.1+ds-2_all.deb ...
Unpacking node-unique-filename (1.1.1+ds-2) ...
Selecting previously unselected package node-cacache.
Preparing to unpack .../410-node-cacache_17.0.3+~cs10.3.7-2_all.deb ...
Unpacking node-cacache (17.0.3+~cs10.3.7-2) ...
Selecting previously unselected package node-is-binary-path.
Preparing to unpack .../411-node-is-binary-path_2.1.0-5_all.deb ...
Unpacking node-is-binary-path (2.1.0-5) ...
Selecting previously unselected package node-path-is-absolute.
Preparing to unpack .../412-node-path-is-absolute_2.0.0-2_all.deb ...
Unpacking node-path-is-absolute (2.0.0-2) ...
7[50;0f[42m[30mProgress: [ 39%][49m[39m [██████████████████████████████▍                                               ] 8Selecting previously unselected package node-set-immediate-shim.
Preparing to unpack .../413-node-set-immediate-shim_2.0.0-2_all.deb ...
Unpacking node-set-immediate-shim (2.0.0-2) ...
Selecting previously unselected package node-readdirp.
Preparing to unpack .../414-node-readdirp_3.6.0-1_all.deb ...
Unpacking node-readdirp (3.6.0-1) ...
Selecting previously unselected package node-chokidar.
Preparing to unpack .../415-node-chokidar_3.6.0-2_all.deb ...
Unpacking node-chokidar (3.6.0-2) ...
Selecting previously unselected package node-tslib.
Preparing to unpack .../416-node-tslib_2.4.1-1_all.deb ...
Unpacking node-tslib (2.4.1-1) ...
Selecting previously unselected package node-chrome-trace-event.
Preparing to unpack .../417-node-chrome-trace-event_1.0.3-2_all.deb ...
Unpacking node-chrome-trace-event (1.0.3-2) ...
Selecting previously unselected package node-ci-info.
Preparing to unpack .../418-node-ci-info_4.0.0+~cs1.1.0-1build2_all.deb ...
Unpacking node-ci-info (4.0.0+~cs1.1.0-1build2) ...
Selecting previously unselected package node-cli-boxes.
Preparing to unpack .../419-node-cli-boxes_3.0.0-1build2_all.deb ...
Unpacking node-cli-boxes (3.0.0-1build2) ...
Selecting previously unselected package node-restore-cursor.
Preparing to unpack .../420-node-restore-cursor_4.0.0-4_all.deb ...
Unpacking node-restore-cursor (4.0.0-4) ...
Selecting previously unselected package node-cli-cursor.
Preparing to unpack .../421-node-cli-cursor_4.0.0-3_all.deb ...
Unpacking node-cli-cursor (4.0.0-3) ...
Selecting previously unselected package node-cli-truncate.
Preparing to unpack .../422-node-cli-truncate_2.1.0-5_all.deb ...
Unpacking node-cli-truncate (2.1.0-5) ...
Selecting previously unselected package node-colors.
Preparing to unpack .../423-node-colors_1.4.0-4_all.deb ...
7[50;0f[42m[30mProgress: [ 40%][49m[39m [███████████████████████████████▏                                              ] 8Unpacking node-colors (1.4.0-4) ...
Selecting previously unselected package node-columnify.
Preparing to unpack .../424-node-columnify_1.6.0+~1.5.1-1_all.deb ...
Unpacking node-columnify (1.6.0+~1.5.1-1) ...
Selecting previously unselected package node-console-control-strings.
Preparing to unpack .../425-node-console-control-strings_1.1.0-3_all.deb ...
Unpacking node-console-control-strings (1.1.0-3) ...
Selecting previously unselected package node-growl.
Preparing to unpack .../426-node-growl_1.10.5-4_all.deb ...
Unpacking node-growl (1.10.5-4) ...
Selecting previously unselected package node-lcov-parse.
Preparing to unpack .../427-node-lcov-parse_1.0.0+20170612git80d039574ed9-6_all.deb ...
Unpacking node-lcov-parse (1.0.0+20170612git80d039574ed9-6) ...
Selecting previously unselected package node-log-driver.
Preparing to unpack .../428-node-log-driver_1.2.7+git+20180219+bba1761737-7_all.deb ...
Unpacking node-log-driver (1.2.7+git+20180219+bba1761737-7) ...
Selecting previously unselected package node-data-uri-to-buffer.
Preparing to unpack .../429-node-data-uri-to-buffer_6.0.2~0~2024040606-4_all.deb ...
Unpacking node-data-uri-to-buffer (6.0.2~0~2024040606-4) ...
Selecting previously unselected package node-fetch.
Preparing to unpack .../430-node-fetch_3.3.2+~cs11.4.11-3_all.deb ...
Unpacking node-fetch (3.3.2+~cs11.4.11-3) ...
Selecting previously unselected package node-coveralls.
Preparing to unpack .../431-node-coveralls_3.1.1-2build1_all.deb ...
Unpacking node-coveralls (3.1.1-2build1) ...
Selecting previously unselected package node-css-selector-tokenizer.
Preparing to unpack .../432-node-css-selector-tokenizer_0.8.0+~cs4.8.3-1_all.deb ...
Unpacking node-css-selector-tokenizer (0.8.0+~cs4.8.3-1) ...
Selecting previously unselected package node-postcss.
Preparing to unpack .../433-node-postcss_8.4.39+~cs9.2.29-1_all.deb ...
Unpacking node-postcss (8.4.39+~cs9.2.29-1) ...
7[50;0f[42m[30mProgress: [ 41%][49m[39m [███████████████████████████████▉                                              ] 8Selecting previously unselected package node-icss-utils.
Preparing to unpack .../434-node-icss-utils_5.1.0+~5.1.0-1_all.deb ...
Unpacking node-icss-utils (5.1.0+~5.1.0-1) ...
Selecting previously unselected package node-postcss-modules-extract-imports.
Preparing to unpack .../435-node-postcss-modules-extract-imports_3.0.0-2_all.deb ...
Unpacking node-postcss-modules-extract-imports (3.0.0-2) ...
Selecting previously unselected package node-postcss-modules-values.
Preparing to unpack .../436-node-postcss-modules-values_4.0.0+~4.0.0-1_all.deb ...
Unpacking node-postcss-modules-values (4.0.0+~4.0.0-1) ...
Selecting previously unselected package node-postcss-value-parser.
Preparing to unpack .../437-node-postcss-value-parser_4.2.0-1_all.deb ...
Unpacking node-postcss-value-parser (4.2.0-1) ...
Selecting previously unselected package node-prr.
Preparing to unpack .../438-node-prr_1.0.1-3_all.deb ...
Unpacking node-prr (1.0.1-3) ...
Selecting previously unselected package node-errno.
Preparing to unpack .../439-node-errno_1.0.0-3_all.deb ...
Unpacking node-errno (1.0.0-3) ...
Selecting previously unselected package node-memory-fs.
Preparing to unpack .../440-node-memory-fs_0.5.0+~0.3.3-2_all.deb ...
Unpacking node-memory-fs (0.5.0+~0.3.3-2) ...
Selecting previously unselected package node-tapable.
Preparing to unpack .../441-node-tapable_2.2.1-3_all.deb ...
Unpacking node-tapable (2.2.1-3) ...
Selecting previously unselected package node-enhanced-resolve.
Preparing to unpack .../442-node-enhanced-resolve_5.15.0-1_all.deb ...
Unpacking node-enhanced-resolve (5.15.0-1) ...
Selecting previously unselected package node-es-module-lexer.
Preparing to unpack .../443-node-es-module-lexer_1.1.0+dfsg-3_all.deb ...
Unpacking node-es-module-lexer (1.1.0+dfsg-3) ...
Selecting previously unselected package node-events.
Preparing to unpack .../444-node-events_3.3.0+~3.0.0-3_all.deb ...
Unpacking node-events (3.3.0+~3.0.0-3) ...
7[50;0f[42m[30mProgress: [ 42%][49m[39m [████████████████████████████████▊                                             ] 8Selecting previously unselected package node-resolve-cwd.
Preparing to unpack .../445-node-resolve-cwd_3.0.0-2_all.deb ...
Unpacking node-resolve-cwd (3.0.0-2) ...
Selecting previously unselected package node-jest-debbundle.
Preparing to unpack .../446-node-jest-debbundle_29.6.2~ds1+~cs73.45.28-5_all.deb ...
Unpacking node-jest-debbundle (29.6.2~ds1+~cs73.45.28-5) ...
Selecting previously unselected package node-interpret.
Preparing to unpack .../447-node-interpret_2.2.0-3_all.deb ...
Unpacking node-interpret (2.2.0-3) ...
Selecting previously unselected package node-merge-stream.
Preparing to unpack .../448-node-merge-stream_2.0.0+~1.1.2-2_all.deb ...
Unpacking node-merge-stream (2.0.0+~1.1.2-2) ...
Selecting previously unselected package node-jest-worker.
Preparing to unpack .../449-node-jest-worker_29.6.2~ds1+~cs73.45.28-5_all.deb ...
Unpacking node-jest-worker (29.6.2~ds1+~cs73.45.28-5) ...
Selecting previously unselected package node-loader-runner.
Preparing to unpack .../450-node-loader-runner_4.3.0-1_all.deb ...
Unpacking node-loader-runner (4.3.0-1) ...
Selecting previously unselected package node-mime.
Preparing to unpack .../451-node-mime_3.0.0+dfsg+~cs6.97.2-1_all.deb ...
Unpacking node-mime (3.0.0+dfsg+~cs6.97.2-1) ...
Selecting previously unselected package node-mime-types.
Preparing to unpack .../452-node-mime-types_2.1.35-2_all.deb ...
Unpacking node-mime-types (2.1.35-2) ...
Selecting previously unselected package node-rechoir.
Preparing to unpack .../453-node-rechoir_0.8.0+~0.6.1-2_all.deb ...
Unpacking node-rechoir (0.8.0+~0.6.1-2) ...
Selecting previously unselected package node-schema-utils.
Preparing to unpack .../454-node-schema-utils_4.2.0~ds-3build3_all.deb ...
Unpacking node-schema-utils (4.2.0~ds-3build3) ...
Selecting previously unselected package node-randombytes.
Preparing to unpack .../455-node-randombytes_2.1.0+~2.0.0-2_all.deb ...
7[50;0f[42m[30mProgress: [ 43%][49m[39m [█████████████████████████████████▌                                            ] 8Unpacking node-randombytes (2.1.0+~2.0.0-2) ...
Selecting previously unselected package node-serialize-javascript.
Preparing to unpack .../456-node-serialize-javascript_6.0.1-1_all.deb ...
Unpacking node-serialize-javascript (6.0.1-1) ...
Selecting previously unselected package node-watchpack.
Preparing to unpack .../457-node-watchpack_2.4.0+~cs2.8.1-1_all.deb ...
Unpacking node-watchpack (2.4.0+~cs2.8.1-1) ...
Selecting previously unselected package node-webassemblyjs.
Preparing to unpack .../458-node-webassemblyjs_1.11.4+dfsg+~cs10.11.17-2_all.deb ...
Unpacking node-webassemblyjs (1.11.4+dfsg+~cs10.11.17-2) ...
Selecting previously unselected package node-source-list-map.
Preparing to unpack .../459-node-source-list-map_2.0.1+dfsg+~0.1.2-1_all.deb ...
Unpacking node-source-list-map (2.0.1+dfsg+~0.1.2-1) ...
Selecting previously unselected package node-webpack-sources.
Preparing to unpack .../460-node-webpack-sources_3.2.3+~3.2.0-2_all.deb ...
Unpacking node-webpack-sources (3.2.3+~3.2.0-2) ...
Selecting previously unselected package node-terser.
Preparing to unpack .../461-node-terser_5.31.3-1_all.deb ...
Unpacking node-terser (5.31.3-1) ...
Selecting previously unselected package terser.
Preparing to unpack .../462-terser_5.31.3-1_all.deb ...
Unpacking terser (5.31.3-1) ...
Selecting previously unselected package node-get-stream.
Preparing to unpack .../463-node-get-stream_8.0.1-11_all.deb ...
Unpacking node-get-stream (8.0.1-11) ...
Selecting previously unselected package node-mimic-fn.
Preparing to unpack .../464-node-mimic-fn_4.0.0-5_all.deb ...
Unpacking node-mimic-fn (4.0.0-5) ...
Selecting previously unselected package node-strip-eof.
Preparing to unpack .../465-node-strip-eof_3.0.0-5_all.deb ...
Unpacking node-strip-eof (3.0.0-5) ...
7[50;0f[42m[30mProgress: [ 44%][49m[39m [██████████████████████████████████▎                                           ] 8Selecting previously unselected package node-execa.
Preparing to unpack .../466-node-execa_8.0.1+dfsg1+~cs12.0.0-1build2_all.deb ...
Unpacking node-execa (8.0.1+dfsg1+~cs12.0.0-1build2) ...
Selecting previously unselected package node-envinfo.
Preparing to unpack .../467-node-envinfo_7.11.0+~cs14.3.0-3_all.deb ...
Unpacking node-envinfo (7.11.0+~cs14.3.0-3) ...
Selecting previously unselected package webpack.
Preparing to unpack .../468-webpack_5.76.1+dfsg2+~cs10.8.15-3_all.deb ...
Unpacking webpack (5.76.1+dfsg2+~cs10.8.15-3) ...
Selecting previously unselected package node-css-loader.
Preparing to unpack .../469-node-css-loader_6.8.1+~cs14.0.17-1_all.deb ...
Unpacking node-css-loader (6.8.1+~cs14.0.17-1) ...
Selecting previously unselected package node-mimic-response.
Preparing to unpack .../470-node-mimic-response_3.1.0-8_all.deb ...
Unpacking node-mimic-response (3.1.0-8) ...
Selecting previously unselected package node-decompress-response.
Preparing to unpack .../471-node-decompress-response_6.0.0-3_all.deb ...
Unpacking node-decompress-response (6.0.0-3) ...
Selecting previously unselected package node-diff.
Preparing to unpack .../472-node-diff_5.0.0~dfsg+~5.0.1-4_all.deb ...
Unpacking node-diff (5.0.0~dfsg+~5.0.1-4) ...
Selecting previously unselected package node-err-code.
Preparing to unpack .../473-node-err-code_2.0.3+dfsg-3_all.deb ...
Unpacking node-err-code (2.0.3+dfsg-3) ...
Selecting previously unselected package node-time-stamp.
Preparing to unpack .../474-node-time-stamp_2.2.0-2_all.deb ...
Unpacking node-time-stamp (2.2.0-2) ...
Selecting previously unselected package node-fancy-log.
Preparing to unpack .../475-node-fancy-log_1.3.3+~cs1.3.1-2_all.deb ...
Unpacking node-fancy-log (1.3.3+~cs1.3.1-2) ...
Selecting previously unselected package node-has-unicode.
Preparing to unpack .../476-node-has-unicode_2.0.1-5_all.deb ...
7[50;0f[42m[30mProgress: [ 45%][49m[39m [███████████████████████████████████                                           ] 8Unpacking node-has-unicode (2.0.1-5) ...
Selecting previously unselected package node-wide-align.
Preparing to unpack .../477-node-wide-align_1.1.3-4_all.deb ...
Unpacking node-wide-align (1.1.3-4) ...
Selecting previously unselected package node-gauge.
Preparing to unpack .../478-node-gauge_4.0.4-2_all.deb ...
Unpacking node-gauge (4.0.4-2) ...
Selecting previously unselected package node-lowercase-keys.
Preparing to unpack .../479-node-lowercase-keys_2.0.0-2_all.deb ...
Unpacking node-lowercase-keys (2.0.0-2) ...
Selecting previously unselected package node-json-buffer.
Preparing to unpack .../480-node-json-buffer_3.0.1+~3.0.0-1_all.deb ...
Unpacking node-json-buffer (3.0.1+~3.0.0-1) ...
Selecting previously unselected package node-p-cancelable.
Preparing to unpack .../481-node-p-cancelable_2.1.1-1_all.deb ...
Unpacking node-p-cancelable (2.1.1-1) ...
Selecting previously unselected package node-got.
Preparing to unpack .../482-node-got_11.8.5+~cs58.13.36-3_all.deb ...
Unpacking node-got (11.8.5+~cs58.13.36-3) ...
Selecting previously unselected package node-http-proxy-agent.
Preparing to unpack .../483-node-http-proxy-agent_7.0.2~0~2024040606-4_all.deb ...
Unpacking node-http-proxy-agent (7.0.2~0~2024040606-4) ...
Selecting previously unselected package node-https-proxy-agent.
Preparing to unpack .../484-node-https-proxy-agent_7.0.4~0~2024040606-4_all.deb ...
Unpacking node-https-proxy-agent (7.0.4~0~2024040606-4) ...
Selecting previously unselected package node-ieee754.
Preparing to unpack .../485-node-ieee754_1.2.1-3_all.deb ...
Unpacking node-ieee754 (1.2.1-3) ...
Selecting previously unselected package node-ip.
Preparing to unpack .../486-node-ip_2.0.1+~1.1.3-1_all.deb ...
Unpacking node-ip (2.0.1+~1.1.3-1) ...
7[50;0f[42m[30mProgress: [ 46%][49m[39m [███████████████████████████████████▉                                          ] 8Selecting previously unselected package node-ip-regex.
Preparing to unpack .../487-node-ip-regex_4.3.0+~4.1.1-1_all.deb ...
Unpacking node-ip-regex (4.3.0+~4.1.1-1) ...
Selecting previously unselected package node-read-package-json.
Preparing to unpack .../488-node-read-package-json_5.0.2+~2.0.0-2_all.deb ...
Unpacking node-read-package-json (5.0.2+~2.0.0-2) ...
Selecting previously unselected package node-npm-bundled.
Preparing to unpack .../489-node-npm-bundled_2.0.1-2_all.deb ...
Unpacking node-npm-bundled (2.0.1-2) ...
Selecting previously unselected package node-osenv.
Preparing to unpack .../490-node-osenv_0.1.5+~0.1.1-1_all.deb ...
Unpacking node-osenv (0.1.5+~0.1.1-1) ...
Selecting previously unselected package node-validate-npm-package-name.
Preparing to unpack .../491-node-validate-npm-package-name_5.0.0+~4.0.0-1_all.deb ...
Unpacking node-validate-npm-package-name (5.0.0+~4.0.0-1) ...
Selecting previously unselected package node-npm-package-arg.
Preparing to unpack .../492-node-npm-package-arg_10.0.0+~3.0.0-2_all.deb ...
Unpacking node-npm-package-arg (10.0.0+~3.0.0-2) ...
Selecting previously unselected package xdg-utils.
Preparing to unpack .../493-xdg-utils_1.2.1-0ubuntu1_all.deb ...
Unpacking xdg-utils (1.2.1-0ubuntu1) ...
Selecting previously unselected package node-opener.
Preparing to unpack .../494-node-opener_1.5.2+~1.4.0-1_all.deb ...
Unpacking node-opener (1.5.2+~1.4.0-1) ...
Selecting previously unselected package node-retry.
Preparing to unpack .../495-node-retry_0.13.1.+~cs2.19.16-1_all.deb ...
Unpacking node-retry (0.13.1.+~cs2.19.16-1) ...
Selecting previously unselected package node-promise-retry.
Preparing to unpack .../496-node-promise-retry_2.0.1-4_all.deb ...
Unpacking node-promise-retry (2.0.1-4) ...
Selecting previously unselected package node-mute-stream.
Preparing to unpack .../497-node-mute-stream_0.0.8+~0.0.1-3_all.deb ...
7[50;0f[42m[30mProgress: [ 47%][49m[39m [████████████████████████████████████▋                                         ] 8Unpacking node-mute-stream (0.0.8+~0.0.1-3) ...
Selecting previously unselected package node-read.
Preparing to unpack .../498-node-read_1.0.7-5_all.deb ...
Unpacking node-read (1.0.7-5) ...
Selecting previously unselected package node-promzard.
Preparing to unpack .../499-node-promzard_0.3.0-2_all.deb ...
Unpacking node-promzard (0.3.0-2) ...
Selecting previously unselected package node-re2:amd64.
Preparing to unpack .../500-node-re2_1.20.12+~cs2.13.13-1_amd64.deb ...
Unpacking node-re2:amd64 (1.20.12+~cs2.13.13-1) ...
Selecting previously unselected package node-require-from-string.
Preparing to unpack .../501-node-require-from-string_2.0.2+~1.2.1-1_all.deb ...
Unpacking node-require-from-string (2.0.2+~1.2.1-1) ...
Selecting previously unselected package node-set-blocking.
Preparing to unpack .../502-node-set-blocking_2.0.0-2_all.deb ...
Unpacking node-set-blocking (2.0.0-2) ...
Selecting previously unselected package node-shell-quote.
Preparing to unpack .../503-node-shell-quote_1.7.4+~1.7.1-1_all.deb ...
Unpacking node-shell-quote (1.7.4+~1.7.1-1) ...
Selecting previously unselected package node-stack-utils.
Preparing to unpack .../504-node-stack-utils_2.0.6+~2.0.1-1_all.deb ...
Unpacking node-stack-utils (2.0.6+~2.0.1-1) ...
Selecting previously unselected package node-yaml.
Preparing to unpack .../505-node-yaml_2.3.4+~cs0.4.0-1_all.deb ...
Unpacking node-yaml (2.3.4+~cs0.4.0-1) ...
Selecting previously unselected package node-tap-parser.
Preparing to unpack .../506-node-tap-parser_13.0.1+~cs4.1.3-2_all.deb ...
Unpacking node-tap-parser (13.0.1+~cs4.1.3-2) ...
Selecting previously unselected package node-tap-mocha-reporter.
Preparing to unpack .../507-node-tap-mocha-reporter_5.0.3+~2.0.2-3_all.deb ...
Unpacking node-tap-mocha-reporter (5.0.3+~2.0.2-3) ...
Selecting previously unselected package node-text-table.
Preparing to unpack .../508-node-text-table_0.2.0-4_all.deb ...
7[50;0f[42m[30mProgress: [ 48%][49m[39m [█████████████████████████████████████▍                                        ] 8Unpacking node-text-table (0.2.0-4) ...
Selecting previously unselected package node-widest-line.
Preparing to unpack .../509-node-widest-line_3.1.0-2_all.deb ...
Unpacking node-widest-line (3.1.0-2) ...
Selecting previously unselected package libglvnd0:amd64.
Preparing to unpack .../510-libglvnd0_1.7.0-1build1_amd64.deb ...
Unpacking libglvnd0:amd64 (1.7.0-1build1) ...
Selecting previously unselected package libglx0:amd64.
Preparing to unpack .../511-libglx0_1.7.0-1build1_amd64.deb ...
Unpacking libglx0:amd64 (1.7.0-1build1) ...
Selecting previously unselected package libgl1:amd64.
Preparing to unpack .../512-libgl1_1.7.0-1build1_amd64.deb ...
Unpacking libgl1:amd64 (1.7.0-1build1) ...
Selecting previously unselected package x11-utils.
Preparing to unpack .../513-x11-utils_7.7+7_amd64.deb ...
Unpacking x11-utils (7.7+7) ...
Selecting previously unselected package x11-xserver-utils.
Preparing to unpack .../514-x11-xserver-utils_7.7+10build2_amd64.deb ...
Unpacking x11-xserver-utils (7.7+10build2) ...
Selecting previously unselected package libegl1:amd64.
Preparing to unpack .../515-libegl1_1.7.0-1build1_amd64.deb ...
Unpacking libegl1:amd64 (1.7.0-1build1) ...
Selecting previously unselected package libgles2:amd64.
Preparing to unpack .../516-libgles2_1.7.0-1build1_amd64.deb ...
Unpacking libgles2:amd64 (1.7.0-1build1) ...
Selecting previously unselected package zutty.
Preparing to unpack .../517-zutty_0.16.0.20240607+dfsg1-1_amd64.deb ...
Unpacking zutty (0.16.0.20240607+dfsg1-1) ...
Selecting previously unselected package libauthen-sasl-perl.
Preparing to unpack .../518-libauthen-sasl-perl_2.1700-1_all.deb ...
Unpacking libauthen-sasl-perl (2.1700-1) ...
7[50;0f[42m[30mProgress: [ 49%][49m[39m [██████████████████████████████████████▏                                       ] 8Selecting previously unselected package node-cli-table.
Preparing to unpack .../519-node-cli-table_0.3.11+~cs0.13.4-3_all.deb ...
Unpacking node-cli-table (0.3.11+~cs0.13.4-3) ...
Selecting previously unselected package node-depd.
Preparing to unpack .../520-node-depd_2.0.0-2_all.deb ...
Unpacking node-depd (2.0.0-2) ...
Selecting previously unselected package node-npmlog.
Preparing to unpack .../521-node-npmlog_7.0.1+~4.1.4-1_all.deb ...
Unpacking node-npmlog (7.0.1+~4.1.4-1) ...
Selecting previously unselected package node-tar.
Preparing to unpack .../522-node-tar_6.2.1+~cs7.0.8-1_all.deb ...
Unpacking node-tar (6.2.1+~cs7.0.8-1) ...
Selecting previously unselected package node-gyp.
Preparing to unpack .../523-node-gyp_9.3.0-3_all.deb ...
Unpacking node-gyp (9.3.0-3) ...
Selecting previously unselected package node-ini.
Preparing to unpack .../524-node-ini_3.0.1-2_all.deb ...
Unpacking node-ini (3.0.1-2) ...
Selecting previously unselected package node-negotiator.
Preparing to unpack .../525-node-negotiator_0.6.3+~0.6.1-1_all.deb ...
Unpacking node-negotiator (0.6.3+~0.6.1-1) ...
Selecting previously unselected package node-ws.
Preparing to unpack .../526-node-ws_8.18.0+~cs13.7.11-1_all.deb ...
Unpacking node-ws (8.18.0+~cs13.7.11-1) ...
Selecting previously unselected package node-tap.
Preparing to unpack .../527-node-tap_16.3.7+ds1+~cs50.9.19-7_all.deb ...
Unpacking node-tap (16.3.7+ds1+~cs50.9.19-7) ...
Selecting previously unselected package npm.
Preparing to unpack .../528-npm_9.2.0~ds1-3_all.deb ...
Unpacking npm (9.2.0~ds1-3) ...
Setting up javascript-common (11+nmu1) ...
7[50;0f[42m[30mProgress: [ 50%][49m[39m [███████████████████████████████████████                                       ] 8apache2_invoke: Enable configuration javascript-common
[0;1;38:5:185mWarning: The unit file, source configuration file or drop-ins of apache2.service changed on disk. Run 'systemctl daemon-reload' to reload units.[0m
Setting up libuv1-dev:amd64 (1.48.0-5) ...
Setting up libxcb-dri3-0:amd64 (1.17.0-2) ...
Setting up node-colors (1.4.0-4) ...
Setting up node-is-primitive (3.0.1-3) ...
Setting up node-log-driver (1.2.7+git+20180219+bba1761737-7) ...
Setting up node-fs.realpath (1.0.0-3) ...
Setting up libllvm19:amd64 (1:19.1.1-1ubuntu1) ...
Setting up libwayland-server0:amd64 (1.23.0-1) ...
Setting up node-ampproject-remapping (2.2.0+~cs5.15.37-1) ...
Setting up node-diff (5.0.0~dfsg+~5.0.1-4) ...
7[50;0f[42m[30mProgress: [ 51%][49m[39m [███████████████████████████████████████▊                                      ] 8Setting up libx11-xcb1:amd64 (2:1.8.7-1build1) ...
Setting up libpciaccess0:amd64 (0.17-3build1) ...
Setting up luit (2.0.20221028-1) ...
Setting up node-object-assign (4.1.1-7) ...
Setting up node-v8-compile-cache (2.4.0-2) ...
Setting up node-lru-cache (10.0.1-3) ...
Setting up lto-disabled-list (53) ...
Setting up node-for-in (1.0.2-4) ...
Setting up libdrm-nouveau2:amd64 (2.4.122-1) ...
Setting up node-abbrev (1.1.1+~1.1.2-1) ...
Setting up libtie-ixhash-perl (1.23-4) ...
7[50;0f[42m[30mProgress: [ 52%][49m[39m [████████████████████████████████████████▌                                     ] 8Setting up node-path-is-inside (1.0.2+~1.0.0-1) ...
Setting up libjs-sprintf-js (1.1.2+ds1+~1.1.2-1) ...
Setting up libxcb-xfixes0:amd64 (1.17.0-2) ...
Setting up node-pify (5.0.0+~cs5.0.1-1) ...
Setting up node-p-limit (4.0.0+~cs4.0.0-5) ...
Setting up node-yallist (4.0.0+~4.0.1-1) ...
Setting up libjs-inherits (2.0.4-6) ...
Setting up node-p-cancelable (2.1.1-1) ...
Setting up node-is-windows (1.0.2+~cs1.0.0-1) ...
Setting up node-ansi-regex (5.0.1-1) ...
Setting up node-yaml (2.3.4+~cs0.4.0-1) ...
7[50;0f[42m[30mProgress: [ 53%][49m[39m [█████████████████████████████████████████▍                                    ] 8Setting up libxi6:amd64 (2:1.8.2-1) ...
Setting up node-strip-json-comments (4.0.0-4) ...
Setting up node-loader-runner (4.3.0-1) ...
Setting up libfont-afm-perl (1.20-4) ...
Setting up node-object-inspect (1.12.2+~cs1.8.1-1) ...
Setting up libxrender1:amd64 (1:0.9.10-1.1build1) ...
Setting up node-slash (4.0.0-3) ...
Setting up node-util-deprecate (1.0.2-3) ...
Setting up node-ieee754 (1.2.1-3) ...
Setting up node-fs-readdir-recursive (1.1.0+~1.1.0-1) ...
7[50;0f[42m[30mProgress: [ 54%][49m[39m [██████████████████████████████████████████▏                                   ] 8Setting up node-v8flags (3.2.0+~3.1.1-1) ...
Setting up node-retry (0.13.1.+~cs2.19.16-1) ...
Setting up libfile-fcntllock-perl (0.22-4ubuntu5) ...
Setting up node-get-caller-file (2.0.5+~cs1.1.1-4) ...
Setting up node-arrify (2.0.1-3) ...
Setting up libclone-perl:amd64 (0.46-1build3) ...
Setting up libalgorithm-diff-perl (1.201-1) ...
Setting up node-eslint-visitor-keys (3.3.0+~1.0.0-1) ...
Setting up libdrm-radeon1:amd64 (2.4.122-1) ...
Setting up node-caniuse-lite (1.0.30001620+dfsg+~1.0.5-2) ...
Setting up node-isobject (4.0.0-2) ...
7[50;0f[42m[30mProgress: [ 55%][49m[39m [██████████████████████████████████████████▉                                   ] 8Setting up libglvnd0:amd64 (1.7.0-1build1) ...
Setting up node-get-value (1:3.0.1-4) ...
Setting up libio-stringy-perl (2.113-2) ...
Setting up node-delegates (1.0.0-3) ...
Setting up libhtml-tagset-perl (3.24-1) ...
Setting up node-depd (2.0.0-2) ...
Setting up libauthen-sasl-perl (2.1700-1) ...
Setting up libxcb-glx0:amd64 (1.17.0-2) ...
Setting up node-isexe (2.0.0+~2.0.1-5) ...
Setting up node-resolve (1.22.8+~cs5.34.15-2) ...
7[50;0f[42m[30mProgress: [ 56%][49m[39m [███████████████████████████████████████████▋                                  ] 8Setting up node-jsonparse (1.3.1-10) ...
Setting up node-core-js-pure (3.33.2-1build2) ...
Setting up node-es-module-lexer (1.1.0+dfsg-3) ...
Setting up node-path-exists (5.0.0-8) ...
Setting up libdrm-intel1:amd64 (2.4.122-1) ...
Setting up liblwp-mediatypes-perl (6.04-2) ...
Setting up libgdk-pixbuf2.0-common (2.42.12+dfsg-1) ...
Setting up node-unicode-match-property-value-ecmascript (2.1.0+ds-1) ...
Setting up node-escape-string-regexp (4.0.0-2) ...
Setting up node-through (2.3.8+~cs0.0.30-1) ...
Setting up node-jsesc (3.0.2+~3.0.1-1) ...
7[50;0f[42m[30mProgress: [ 57%][49m[39m [████████████████████████████████████████████▍                                 ] 8Setting up node-regjsparser (0.9.1+ds-2) ...
Setting up libxcb-shape0:amd64 (1.17.0-2) ...
Setting up libjs-source-map (0.7.0++dfsg2+really.0.6.1-15) ...
Setting up x11-common (1:7.7+23ubuntu3) ...
Setting up node-p-locate (6.0.0-12) ...
Setting up libtry-tiny-perl (0.31-2) ...
Setting up node-negotiator (0.6.3+~0.6.1-1) ...
Setting up node-tslib (2.4.1-1) ...
Setting up node-strip-bom (4.0.0-2) ...
Setting up node-decamelize (4.0.0-2) ...
7[50;0f[42m[30mProgress: [ 58%][49m[39m [█████████████████████████████████████████████▏                                ] 8Setting up libxxf86dga1:amd64 (2:1.1.5-1build1) ...
Setting up perl-openssl-defaults:amd64 (7build3) ...
Setting up node-stack-utils (2.0.6+~2.0.1-1) ...
Setting up node-normalize-path (3.0.0+~3.0.0-1) ...
Setting up node-ci-info (4.0.0+~cs1.1.0-1build2) ...
Setting up node-color-name (1.1.4+~1.1.1-2) ...
Setting up node-chrome-trace-event (1.0.3-2) ...
Setting up node-json-buffer (3.0.1+~3.0.0-1) ...
Setting up node-electron-to-chromium (1.4.773-1) ...
Setting up libencode-locale-perl (1.05-3) ...
Setting up node-console-control-strings (1.1.0-3) ...
7[50;0f[42m[30mProgress: [ 59%][49m[39m [██████████████████████████████████████████████                                ] 8Setting up node-functional-red-black-tree (1.0.1+20181105-7) ...
Setting up node-source-list-map (2.0.1+dfsg+~0.1.2-1) ...
Setting up libxcb-shm0:amd64 (1.17.0-2) ...
Setting up node-camelcase (7.0.0-3) ...
Setting up node-resumer (0.0.0-6) ...
Setting up node-uuid (8.3.2+~8.3.4-1) ...
Setting up node-pascalcase (1.0.0-1) ...
Setting up node-auto-bind (4.0.0-2) ...
Setting up node-terser (5.31.3-1) ...
Setting up node-path-type (4.0.0-3) ...
Setting up node-indent-string (4.0.0-2) ...
7[50;0f[42m[30mProgress: [ 60%][49m[39m [██████████████████████████████████████████████▊                               ] 8Setting up node-yargs-parser (21.1.1+~21.0.0-4) ...
Setting up node-sellside-emitter (1.2.1-3) ...
Setting up node-typedarray (0.0.7-1) ...
Setting up libfakeroot:amd64 (1.36-1) ...
Setting up node-function-bind (1.1.2+~cs2.1.14-1) ...
Setting up libxxf86vm1:amd64 (1:1.1.4-1build4) ...
Setting up node-clone (2.1.2+~2.1.2-1) ...
Setting up node-p-map (4.0.0+~3.1.0+~3.0.1-2) ...
Setting up node-iferr (1.0.2+~1.0.2-1) ...
Setting up node-chownr (2.0.0-3) ...
7[50;0f[42m[30mProgress: [ 61%][49m[39m [███████████████████████████████████████████████▌                              ] 8Setting up node-has-flag (5.0.1-1) ...
Setting up node-estraverse (5.3.0+ds+~5.1.1-1) ...
Setting up node-regjsgen (0.7.1+ds-1) ...
Setting up fakeroot (1.36-1) ...
update-alternatives: using /usr/bin/fakeroot-sysv to provide /usr/bin/fakeroot (fakeroot) in auto mode
Setting up libxcb-present0:amd64 (1.17.0-2) ...
Setting up node-lodash-packages (4.17.21+dfsg+~cs8.31.198.20210220-9) ...
Setting up node-json-schema-traverse (1.0.0-3) ...
Setting up node-mime (3.0.0+dfsg+~cs6.97.2-1) ...
Setting up node-inherits (2.0.4-6) ...
Setting up node-path-is-absolute (2.0.0-2) ...
Setting up node-locate-path (7.1.1-2) ...
7[50;0f[42m[30mProgress: [ 62%][49m[39m [████████████████████████████████████████████████▍                             ] 8Setting up node-ini (3.0.1-2) ...
Setting up node-postcss-value-parser (4.2.0-1) ...
Setting up node-esrecurse (4.3.0-2) ...
Setting up node-is-descriptor (3.0.0-2) ...
Setting up node-safe-buffer (5.2.1+~cs2.1.2-3) ...
Setting up node-promise-inflight (1.0.1+~1.0.0-1) ...
Setting up libgles2:amd64 (1.7.0-1build1) ...
Setting up node-rechoir (0.8.0+~0.6.1-2) ...
Setting up node-json-parse-better-errors (1.0.2+~cs3.3.1-3) ...
Setting up node-unicode-canonical-property-names-ecmascript (2.0.0-2) ...
7[50;0f[42m[30mProgress: [ 63%][49m[39m [█████████████████████████████████████████████████▏                            ] 8Setting up node-sprintf-js (1.1.2+ds1+~1.1.2-1) ...
Setting up node-flatted (3.2.7~ds-1) ...
Setting up node-y18n (5.0.8+~5.0.0-3) ...
Setting up node-fast-deep-equal (3.1.3-3) ...
Setting up node-defined (1.0.1+~1.0.0-1) ...
Setting up node-shebang-regex (3.0.0-2) ...
Setting up node-mime-types (2.1.35-2) ...
Setting up node-for-own (1.0.0-3) ...
Setting up node-err-code (2.0.3+dfsg-3) ...
Setting up libdata-dump-perl (1.25-1) ...
Setting up node-resolve-from (5.0.0+~3.1.0+~3.3.0+~2.0.0-1) ...
7[50;0f[42m[30mProgress: [ 64%][49m[39m [█████████████████████████████████████████████████▉                            ] 8Setting up libxfixes3:amd64 (1:6.0.0-2build1) ...
Setting up libxcb-sync1:amd64 (1.17.0-2) ...
Setting up libipc-system-simple-perl (1.30-2) ...
Setting up node-balanced-match (2.0.0-1) ...
Setting up node-convert-source-map (1.9.0+~1.5.2-1) ...
Setting up node-eslint-scope (7.1.1+~3.7.4-1) ...
Setting up libxml-xpathengine-perl (0.14-2) ...
Setting up node-brace-expansion (2.0.1+~1.1.0-1) ...
Setting up node-is-stream (3.0.0-4) ...
Setting up node-spdx-exceptions (2.3.0-2) ...
Setting up node-ansi-escapes (5.0.0+really.4.3.1-1) ...
7[50;0f[42m[30mProgress: [ 65%][49m[39m [██████████████████████████████████████████████████▋                           ] 8Setting up node-get-stream (8.0.1-11) ...
Setting up libquadmath0:amd64 (14.2.0-4ubuntu2) ...
Setting up node-lcov-parse (1.0.0+20170612git80d039574ed9-6) ...
Setting up libxinerama1:amd64 (2:1.1.4-3build1) ...
Setting up node-js-tokens (8.0.0-2) ...
Setting up node-core-js (3.33.2-1build2) ...
Setting up node-interpret (2.2.0-3) ...
Setting up node-strip-ansi (6.0.1-2) ...
Setting up node-set-blocking (2.0.0-2) ...
Setting up node-prr (1.0.1-3) ...
7[50;0f[42m[30mProgress: [ 66%][49m[39m [███████████████████████████████████████████████████▌                          ] 8Setting up libxv1:amd64 (2:1.0.11-1.1build1) ...
Setting up libssl-dev:amd64 (3.3.1-2ubuntu2.1) ...
Setting up node-write (2.0.0~6.0.1+~3.0.4+~2.0.0+~1.0.0+~2.0.1-1) ...
Setting up node-ignore (5.2.1-1) ...
Setting up libmpc3:amd64 (1.3.1-1build2) ...
Setting up node-repeat-string (1.6.1+repack-1) ...
Setting up libio-html-perl (1.004-3) ...
Setting up node-globals (13.23.0-1) ...
Setting up node-deep-is (0.1.4-1) ...
Setting up libxrandr2:amd64 (2:1.5.4-1) ...
Setting up node-signal-exit (4.1.0-7) ...
7[50;0f[42m[30mProgress: [ 67%][49m[39m [████████████████████████████████████████████████████▎                         ] 8Setting up node-require-from-string (2.0.2+~1.2.1-1) ...
Setting up node-randombytes (2.1.0+~2.0.0-2) ...
Setting up node-which (2.0.2+~cs1.3.2-3) ...
Setting up node-source-map (0.7.0++dfsg2+really.0.6.1-15) ...
Setting up node-wrappy (1.0.2-3) ...
Setting up node-object-visit (1.0.1-5) ...
Setting up libglapi-mesa:amd64 (24.2.8-1ubuntu1~24.10.1) ...
Setting up node-text-table (0.2.0-4) ...
Setting up libdpkg-perl (1.22.11ubuntu1) ...
Setting up libvulkan1:amd64 (1.3.290.0-1) ...
7[50;0f[42m[30mProgress: [ 68%][49m[39m [█████████████████████████████████████████████████████                         ] 8Setting up node-require-directory (2.1.1+~2.1.2-1) ...
Setting up node-ip (2.0.1+~1.1.3-1) ...
Setting up node-quick-lru (6.1.1-4) ...
Setting up node-regenerator-runtime (0.15.2+~0.10.8-1) ...
Setting up node-punycode (2.2.3-2) ...
Setting up libtimedate-perl (2.3300-2) ...
Setting up node-css-selector-tokenizer (0.8.0+~cs4.8.3-1) ...
Setting up libubsan1:amd64 (14.2.0-4ubuntu2) ...
Setting up libxcb-dri2-0:amd64 (1.17.0-2) ...
Setting up node-to-fast-properties (3.0.1-3) ...
Setting up node-defaults (1.0.4+~1.0.3-1) ...
7[50;0f[42m[30mProgress: [ 69%][49m[39m [█████████████████████████████████████████████████████▊                        ] 8Setting up node-mute-stream (0.0.8+~0.0.1-3) ...
Setting up node-memfs (3.4.12+~cs1.0.3-1) ...
Setting up node-mimic-response (3.1.0-8) ...
Setting up node-commander (9.4.1-1) ...
Setting up libjs-typedarray-to-buffer (4.0.0-2) ...
Setting up node-graceful-fs (4.2.10-1) ...
Setting up node-merge-stream (2.0.0+~1.1.2-2) ...
Setting up node-is-path-cwd (2.2.0-2) ...
Setting up libxshmfence1:amd64 (1.3-1build5) ...
Setting up libhwasan0:amd64 (14.2.0-4ubuntu2) ...
7[50;0f[42m[30mProgress: [ 70%][49m[39m [██████████████████████████████████████████████████████▌                       ] 8Setting up libxcb-randr0:amd64 (1.17.0-2) ...
Setting up node-jsonify (0.0.1-1) ...
Setting up libasan8:amd64 (14.2.0-4ubuntu2) ...
Setting up node-json-stable-stringify (1.0.2+repack1+~cs1.0.34-2) ...
Setting up node-fast-levenshtein (2.0.6+ds-3) ...
Setting up libjs-regenerate (1.4.2-3) ...
Setting up node-hosted-git-info (6.1.1-2) ...
Setting up node-aproba (2.0.0-3) ...
Setting up node-unicode-property-aliases-ecmascript (2.1.0+ds-1) ...
Setting up node-binary-extensions (2.2.0-2) ...
Setting up node-espree (9.4.1~dfsg-2) ...
7[50;0f[42m[30mProgress: [ 71%][49m[39m [███████████████████████████████████████████████████████▍                      ] 8Setting up node-is-plain-object (5.0.0-7) ...
Setting up node-eslint-utils (3.0.0-3) ...
Setting up node-esprima (4.0.1+ds+~4.0.3-2) ...
Setting up node-mimic-fn (4.0.0-5) ...
Setting up node-path-dirname (1.0.2-2) ...
Setting up node-ip-regex (4.3.0+~4.1.1-1) ...
Setting up node-spdx-license-ids (3.0.12-1) ...
Setting up node-string-decoder (1.3.0-6) ...
Setting up node-is-path-inside (3.0.3-2) ...
Setting up libgdk-pixbuf-2.0-0:amd64 (2.42.12+dfsg-1) ...
Setting up node-esutils (2.0.3+~2.0.0-1) ...
7[50;0f[42m[30mProgress: [ 72%][49m[39m [████████████████████████████████████████████████████████▏                     ] 8Setting up libabsl20230802:amd64 (20230802.1-4ubuntu1.2) ...
Setting up node-time-stamp (2.2.0-2) ...
Setting up node-commondir (1.0.1+~1.0.0-1) ...
Setting up libjs-prettify (2015.12.04+dfsg-1.1) ...
Setting up libjs-events (3.3.0+~3.0.0-3) ...
Setting up node-neo-async (2.6.2+~cs3.0.0-3) ...
Setting up node-mkdirp (1.0.4+~1.0.2-4) ...
Setting up node-run-queue (2.0.0-3) ...
Setting up node-core-util-is (1.0.3-1) ...
Setting up node-json-schema (0.4.0+~7.0.11-1) ...
7[50;0f[42m[30mProgress: [ 73%][49m[39m [████████████████████████████████████████████████████████▉                     ] 8Setting up node-uri-js (4.4.0+dfsg-8) ...
Setting up node-prelude-ls (1.2.1+dfsg-3) ...
Setting up node-minimatch (9.0.3-5) ...
Setting up libxkbfile1:amd64 (1:1.1.0-1build4) ...
Setting up node-es6-error (4.1.1-5) ...
Setting up node-cli-boxes (3.0.0-1build2) ...
Setting up libtsan2:amd64 (14.2.0-4ubuntu2) ...
Setting up node-archy (1.0.0-6) ...
Setting up libjs-async (0.8.0-6) ...
Setting up node-imurmurhash (0.1.4+dfsg+~0.1.1-2) ...
Setting up libisl23:amd64 (0.27-1) ...
7[50;0f[42m[30mProgress: [ 74%][49m[39m [█████████████████████████████████████████████████████████▋                    ] 8Setting up node-anymatch (3.1.3+~cs4.6.1-2) ...
Setting up node-set-immediate-shim (2.0.0-2) ...
Setting up node-foreground-child (3.1.1-2) ...
Setting up node-wordwrap (1.0.0-4) ...
Setting up node-read (1.0.7-5) ...
Setting up node-regexpp (3.2.0-5) ...
Setting up node-is-arrayish (0.3.2-3) ...
Setting up node-nopt (5.0.0-4) ...
Setting up node-base64-js (1.5.1+dfsg+~1.3.0-2) ...
Setting up node-map-visit (1.0.0-4) ...
7[50;0f[42m[30mProgress: [ 75%][49m[39m [██████████████████████████████████████████████████████████▌                   ] 8Setting up libxcomposite1:amd64 (1:0.4.5-1build3) ...
Setting up node-esquery (1.4.2~ds-1) ...
Setting up node-npm-run-path (5.1.0+~4.0.0-8) ...
Setting up libalgorithm-diff-xs-perl:amd64 (0.04-8build3) ...
Setting up node-is-buffer (2.0.5-2) ...
Setting up xdg-utils (1.2.1-0ubuntu1) ...
update-alternatives: using /usr/bin/xdg-open to provide /usr/bin/open (open) in auto mode
Setting up node-color-convert (2.0.1+~cs2.0.0-2) ...
Setting up node-lodash (4.17.21+dfsg+~cs8.31.198.20210220-9) ...
Setting up node-progress (2.0.3-2) ...
Setting up libcc1-0:amd64 (14.2.0-4ubuntu2) ...
Setting up liburi-perl (5.28-1) ...
7[50;0f[42m[30mProgress: [ 76%][49m[39m [███████████████████████████████████████████████████████████▎                  ] 8Setting up node-json5 (2.2.3+dfsg-1build1) ...
Setting up libx11-protocol-perl (0.56-9) ...
Setting up node-data-uri-to-buffer (6.0.2~0~2024040606-4) ...
Setting up liblsan0:amd64 (14.2.0-4ubuntu2) ...
Setting up node-async-each (1.0.3-3) ...
Setting up libitm1:amd64 (14.2.0-4ubuntu2) ...
Setting up node-isarray (2.0.5-4) ...
Setting up node-osenv (0.1.5+~0.1.1-1) ...
Setting up node-is-plain-obj (3.0.0-2) ...
Setting up node-is-extglob (2.1.1-5) ...
Setting up node-tapable (2.2.1-3) ...
7[50;0f[42m[30mProgress: [ 77%][49m[39m [████████████████████████████████████████████████████████████                  ] 8Setting up node-ms (2.1.3+~cs0.7.31-3) ...
Setting up node-shebang-command (2.0.0-1) ...
Setting up libalgorithm-merge-perl (0.08-5) ...
Setting up libjs-is-typedarray (1.0.0-4) ...
Setting up node-regenerate (1.4.2-3) ...
Setting up libdrm-amdgpu1:amd64 (2.4.122-1) ...
Setting up node-lowercase-keys (2.0.0-2) ...
Setting up node-babel-plugin-add-module-exports (1.0.4+dfsg1~cs5.8.0-4) ...
Setting up node-decompress-response (6.0.0-3) ...
Setting up node-strip-eof (3.0.0-5) ...
7[50;0f[42m[30mProgress: [ 78%][49m[39m [████████████████████████████████████████████████████████████▊                 ] 8Setting up node-process-nextick-args (2.0.1-3) ...
Setting up node-semver (7.6.1+~7.5.8-1) ...
Setting up node-has-unicode (2.0.1-5) ...
Setting up gyp (0.16.2-1) ...
Setting up node-picocolors (1.0.0-4) ...
Setting up libwayland-client0:amd64 (1.23.0-1) ...
Setting up libnet-ssleay-perl:amd64 (1.94-1build4) ...
Setting up node-builtins (5.0.1-1) ...
Setting up libgl1-amber-dri:amd64 (21.3.9-0ubuntu2) ...
Setting up mesa-vulkan-drivers:amd64 (24.2.8-1ubuntu1~24.10.1) ...
Setting up node-readable-stream (3.6.0+~cs3.0.0-4build1) ...
7[50;0f[42m[30mProgress: [ 79%][49m[39m [█████████████████████████████████████████████████████████████▋                ] 8Setting up libice6:amd64 (2:1.0.10-1build3) ...
Setting up libhttp-date-perl (6.06-1) ...
Setting up mesa-libgallium:amd64 (24.2.8-1ubuntu1~24.10.1) ...
Setting up node-is-glob (4.0.3-2) ...
Setting up libre2-11:amd64 (20240501-3build1) ...
Setting up libxft2:amd64 (2.3.6-1build1) ...
Setting up node-promise-retry (2.0.1-4) ...
Setting up libfile-basedir-perl (0.09-2) ...
Setting up node-supports-color (8.1.1+~8.1.1-1) ...
Setting up libfile-listing-perl (6.16-1) ...
7[50;0f[42m[30mProgress: [ 80%][49m[39m [██████████████████████████████████████████████████████████████▍               ] 8Setting up node-execa (8.0.1+dfsg1+~cs12.0.0-1build2) ...
Setting up node-error-ex (1.3.2-4) ...
Setting up node-once (1.4.1-1) ...
Setting up node-webpack-sources (3.2.3+~3.2.0-2) ...
Setting up libnode-dev (20.16.0+dfsg-1ubuntu1) ...
Setting up node-n3 (1.16.3+~1.2.3+~1.10.4-1) ...
Setting up node-is-extendable (1.0.1-3) ...
Setting up libgbm1:amd64 (24.2.8-1ubuntu1~24.10.1) ...
Setting up node-doctrine (3.0.0-4) ...
Setting up node-serialize-javascript (6.0.1-1) ...
Setting up libxtst6:amd64 (2:1.2.3-1.1build1) ...
7[50;0f[42m[30mProgress: [ 81%][49m[39m [███████████████████████████████████████████████████████████████▏              ] 8Setting up node-set-value (4.1.0+~4.0.1-2) ...
Setting up libxcursor1:amd64 (1:1.2.2-1) ...
Setting up node-ajv (8.12.0~ds+~2.1.1-5) ...
Setting up libgl1-mesa-dri:amd64 (24.2.8-1ubuntu1~24.10.1) ...
Setting up node-are-we-there-yet (3.0.1+~1.1.0-1) ...
Setting up node-shell-quote (1.7.4+~1.7.1-1) ...
Setting up node-errno (1.0.0-3) ...
Setting up node-find-up (6.3.0-7) ...
Setting up libnet-http-perl (6.23-1) ...
Setting up node-kind-of (6.0.3+dfsg-2) ...
7[50;0f[42m[30mProgress: [ 82%][49m[39m [███████████████████████████████████████████████████████████████▉              ] 8Setting up node-is-binary-path (2.1.0-5) ...
Setting up node-debug (4.3.4+~cs4.1.7-1) ...
Setting up node-events (3.3.0+~3.0.0-3) ...
Setting up node-agent-base (7.1.1~0~2024040606-4) ...
Setting up node-minimist (1.2.8+~cs5.3.5-1) ...
Setting up node-browserslist (4.23.0+~cs6.1.32-1) ...
Setting up node-argparse (2.0.1-2) ...
Setting up node-fancy-log (1.3.3+~cs1.3.1-2) ...
Setting up dpkg-dev (1.22.11ubuntu1) ...
Setting up node-define-property (2.0.2+really+2.0.2-3) ...
Setting up node-make-dir (3.1.0-3) ...
7[50;0f[42m[30mProgress: [ 83%][49m[39m [████████████████████████████████████████████████████████████████▊             ] 8Setting up node-validate-npm-package-name (5.0.0+~4.0.0-1) ...
Setting up terser (5.31.3-1) ...
Setting up node-promzard (0.3.0-2) ...
Setting up node-wcwidth.js (1.0.2-2) ...
Setting up node-resolve-cwd (3.0.0-2) ...
Setting up node-fetch (3.3.2+~cs11.4.11-3) ...
Setting up node-source-map-support (0.5.21+ds+~0.5.4-1) ...
Setting up node-babel7-runtime (7.20.15+ds1+~cs214.269.168-7) ...
Setting up node-iconv-lite (0.6.3-3) ...
Setting up node-type-check (0.4.0+dfsg-3) ...
Setting up libegl-mesa0:amd64 (24.2.8-1ubuntu1~24.10.1) ...
7[50;0f[42m[30mProgress: [ 84%][49m[39m [█████████████████████████████████████████████████████████████████▌            ] 8Setting up node-unique-filename (1.1.1+ds-2) ...
Setting up node-unicode-match-property-ecmascript (2.0.0-2) ...
Setting up node-ansi-styles (6.2.1-3) ...
Setting up node-re2:amd64 (1.20.12+~cs2.13.13-1) ...
Setting up node-readdirp (3.6.0-1) ...
Setting up node-pkg-dir (5.0.0-2) ...
Setting up libnotify4:amd64 (0.8.3-1build2) ...
Setting up node-got (11.8.5+~cs58.13.36-3) ...
Setting up node-collection-visit (1.0.0-4) ...
Setting up node-restore-cursor (4.0.0-4) ...
7[50;0f[42m[30mProgress: [ 85%][49m[39m [██████████████████████████████████████████████████████████████████▎           ] 8Setting up node-async (0.8.0-6) ...
Setting up node-optimist (0.6.1+~0.0.30-2) ...
Setting up cpp-14-x86-64-linux-gnu (14.2.0-4ubuntu2) ...
Setting up node-chalk (5.3.0-1build1) ...
Setting up node-spdx-expression-parse (3.0.1+~3.0.1-1) ...
Setting up node-mixin-deep (2.0.1-3) ...
Setting up node-memory-fs (0.5.0+~0.3.3-2) ...
Setting up libfile-desktopentry-perl (0.22-3) ...
Setting up cpp-14 (14.2.0-4ubuntu2) ...
Setting up libnotify-bin (0.8.3-1build2) ...
Setting up node-concat-stream (2.0.0+~2.0.0-2) ...
7[50;0f[42m[30mProgress: [ 86%][49m[39m [███████████████████████████████████████████████████████████████████           ] 8Setting up node-is-typedarray (1.0.0-4) ...
Setting up libwww-robotrules-perl (6.02-1) ...
Setting up node-regenerate-unicode-properties (10.1.0+ds-1) ...
Setting up node-inflight (1.0.6-2) ...
Setting up libgdk-pixbuf2.0-bin (2.42.12+dfsg-1) ...
Setting up libhtml-parser-perl:amd64 (3.83-1) ...
Setting up node-glob-parent (6.0.2+~5.1.1-2) ...
Setting up libegl1:amd64 (1.7.0-1build1) ...
Setting up node-enhanced-resolve (5.15.0-1) ...
Setting up node-postcss (8.4.39+~cs9.2.29-1) ...
7[50;0f[42m[30mProgress: [ 87%][49m[39m [███████████████████████████████████████████████████████████████████▊          ] 8Setting up node-has-values (2.0.1-4) ...
Setting up node-npm-package-arg (10.0.0+~3.0.0-2) ...
Setting up node-opener (1.5.2+~1.4.0-1) ...
Setting up node-jest-worker (29.6.2~ds1+~cs73.45.28-5) ...
Setting up libgcc-14-dev:amd64 (14.2.0-4ubuntu2) ...
Setting up node-encoding (0.1.13-2) ...
Setting up node-js-yaml (4.1.0+dfsg+~4.0.5-7) ...
Setting up node-postcss-modules-extract-imports (3.0.0-2) ...
Setting up libstdc++-14-dev:amd64 (14.2.0-4ubuntu2) ...
Setting up libsm6:amd64 (2:1.2.3-1build3) ...
Setting up libio-socket-ssl-perl (2.088-1) ...
7[50;0f[42m[30mProgress: [ 88%][49m[39m [████████████████████████████████████████████████████████████████████▋         ] 8Setting up node-slice-ansi (5.0.0+~cs9.0.0-5) ...
Setting up node-https-proxy-agent (7.0.4~0~2024040606-4) ...
Setting up node-string-width (4.2.3+~cs13.2.3-1) ...
Setting up libhttp-message-perl (6.46-1ubuntu1) ...
Setting up libhtml-form-perl (6.11-1) ...
Setting up node-fs-write-stream-atomic (1.0.10-6) ...
Setting up cpp-x86-64-linux-gnu (4:14.1.0-2ubuntu1) ...
Setting up node-cli-cursor (4.0.0-3) ...
Setting up libfile-mimeinfo-perl (0.35-1) ...
Setting up handlebars (3:4.7.7+~4.1.0-1) ...
Setting up node-regexpu-core (5.2.2-3) ...
7[50;0f[42m[30mProgress: [ 89%][49m[39m [█████████████████████████████████████████████████████████████████████▍        ] 8Setting up libhttp-negotiate-perl (6.01-2) ...
Setting up node-union-value (2.0.1-4) ...
Setting up node-is-number (7.0.0-4) ...
Setting up libglx-mesa0:amd64 (24.2.8-1ubuntu1~24.10.1) ...
Setting up libglx0:amd64 (1.7.0-1build1) ...
Setting up node-ajv-keywords (5.1.0-4) ...
Setting up node-columnify (1.6.0+~1.5.1-1) ...
Setting up node-regenerator-transform (0.15.2+~0.10.8-1) ...
Setting up libhttp-cookies-perl (6.11-1) ...
Setting up node-core-js-compat (3.33.2-1build2) ...
7[50;0f[42m[30mProgress: [ 90%][49m[39m [██████████████████████████████████████████████████████████████████████▏       ] 8Setting up libhtml-tree-perl (5.07-3) ...
Setting up node-http-proxy-agent (7.0.2~0~2024040606-4) ...
Setting up node-clone-deep (4.0.1+~cs7.0.2-1) ...
Setting up node-growl (1.10.5-4) ...
Setting up libhtml-format-perl (2.16-2) ...
Setting up node-coveralls (3.1.1-2build1) ...
Setting up node-levn (0.4.1+dfsg-2) ...
Setting up node-spdx-correct (3.1.1-2) ...
Setting up libgl1:amd64 (1.7.0-1build1) ...
Setting up node-wrap-ansi (8.0.1+~8.0.1-3) ...
Setting up libnet-smtp-ssl-perl (1.04-2) ...
7[50;0f[42m[30mProgress: [ 91%][49m[39m [██████████████████████████████████████████████████████████████████████▉       ] 8Setting up node-glob (8.1.0+~cs8.5.15-1) ...
Setting up libmailtools-perl (2.21-3) ...
Setting up node-ws (8.18.0+~cs13.7.11-1) ...
Setting up node-widest-line (3.1.0-2) ...
Setting up libxt6t64:amd64 (1:1.2.1-1.2build1) ...
Setting up node-icss-utils (5.1.0+~5.1.0-1) ...
Setting up node-schema-utils (4.2.0~ds-3build3) ...
Setting up node-typedarray-to-buffer (4.0.0-2) ...
Setting up node-cli-table (0.3.11+~cs0.13.4-3) ...
Setting up libhttp-daemon-perl (6.16-1) ...
7[50;0f[42m[30mProgress: [ 92%][49m[39m [███████████████████████████████████████████████████████████████████████▊      ] 8Setting up node-minipass (5.0.0+~cs10.3.21-2) ...
Setting up cpp (4:14.1.0-2ubuntu1) ...
Setting up node-has-value (2.0.2-4) ...
Setting up node-cli-truncate (2.1.0-5) ...
Setting up node-wide-align (1.1.3-4) ...
Setting up gcc-14-x86-64-linux-gnu (14.2.0-4ubuntu2) ...
Setting up node-unset-value (2.0.1-1) ...
Setting up node-cliui (7.0.4+repack+~cs3.1.0-4) ...
Setting up node-rimraf (3.0.2-2) ...
Setting up node-postcss-modules-values (4.0.0+~4.0.0-1) ...
Setting up node-validate-npm-package-license (3.0.4-2) ...
7[50;0f[42m[30mProgress: [ 93%][49m[39m [████████████████████████████████████████████████████████████████████████▌     ] 8Setting up node-optionator (0.9.1+dfsg+~cs1.2.3-1) ...
Setting up node-ssri (9.0.1-3) ...
Setting up node-yargs (16.2.0+~16.0.4-7) ...
Setting up node-to-regex-range (5.0.1-4) ...
Setting up node-flat-cache (3.0.4~6.0.1+~3.0.4+~2.0.0+~1.0.0+~2.0.1-1) ...
Setting up libxmu6:amd64 (2:1.1.3-3build2) ...
Setting up node-envinfo (7.11.0+~cs14.3.0-3) ...
Setting up gcc-x86-64-linux-gnu (4:14.1.0-2ubuntu1) ...
Setting up node-write-file-atomic (4.0.2+~4.0.0-2) ...
Setting up node-copy-concurrently (1.0.5-9) ...
7[50;0f[42m[30mProgress: [ 94%][49m[39m [█████████████████████████████████████████████████████████████████████████▎    ] 8Setting up node-move-concurrently (1.0.1-5) ...
Setting up libxaw7:amd64 (2:1.0.14-1build2) ...
Setting up x11-xserver-utils (7.7+10build2) ...
Setting up gcc-14 (14.2.0-4ubuntu2) ...
Setting up node-gauge (4.0.4-2) ...
Setting up node-file-entry-cache (6.0.1+~3.0.4+~2.0.0+~1.0.0+~2.0.1-1) ...
Setting up node-normalize-package-data (4.0.1+~2.4.1-1) ...
Setting up node-cache-base (4.0.2-1) ...
Setting up node-escodegen (2.1.0+dfsg+~0.0.8-1) ...
Setting up g++-14-x86-64-linux-gnu (14.2.0-4ubuntu2) ...
Setting up node-tap-parser (13.0.1+~cs4.1.3-2) ...
7[50;0f[42m[30mProgress: [ 95%][49m[39m [██████████████████████████████████████████████████████████████████████████▏   ] 8Setting up zutty (0.16.0.20240607+dfsg1-1) ...
update-alternatives: using /usr/bin/zutty to provide /usr/bin/x-terminal-emulator (x-terminal-emulator) in auto mode
Setting up node-tar (6.2.1+~cs7.0.8-1) ...
Setting up x11-utils (7.7+7) ...
Setting up g++-x86-64-linux-gnu (4:14.1.0-2ubuntu1) ...
Setting up g++-14 (14.2.0-4ubuntu2) ...
Setting up node-npmlog (7.0.1+~4.1.4-1) ...
Setting up node-fill-range (7.1.1+~7.0.3-1) ...
Setting up node-cacache (17.0.3+~cs10.3.7-2) ...
Setting up node-read-package-json (5.0.2+~2.0.0-2) ...
Setting up node-base (3.0.0-3) ...
Setting up eslint (6.4.0~dfsg+~6.1.9-12) ...
7[50;0f[42m[30mProgress: [ 96%][49m[39m [██████████████████████████████████████████████████████████████████████████▉   ] 8Setting up gcc (4:14.1.0-2ubuntu1) ...
Setting up node-tap-mocha-reporter (5.0.3+~2.0.2-3) ...
Setting up node-npm-bundled (2.0.1-2) ...
Setting up node-gyp (9.3.0-3) ...
Setting up g++ (4:14.1.0-2ubuntu1) ...
update-alternatives: using /usr/bin/g++ to provide /usr/bin/c++ (c++) in auto mode
Setting up node-braces (3.0.3+~3.0.4-1) ...
Setting up build-essential (12.10ubuntu1) ...
Setting up node-chokidar (3.6.0-2) ...
Setting up node-watchpack (2.4.0+~cs2.8.1-1) ...
Setting up node-micromatch (4.0.7+~4.0.9-1) ...
7[50;0f[42m[30mProgress: [ 97%][49m[39m [███████████████████████████████████████████████████████████████████████████▋  ] 8Setting up node-globby (13.1.3+~cs16.25.40-2) ...
Setting up node-del (7.0.0-5) ...
Setting up node-find-cache-dir (3.3.2+~3.2.1-1) ...
Setting up node-babel-helper-define-polyfill-provider (0.3.3~0~20220913+ds1-1) ...
Setting up liblwp-protocol-https-perl (6.14-1) ...
Setting up node-babel-plugin-polyfill-corejs3 (0.6.0~0~20220913+ds1-1) ...
Setting up node-babel-plugin-polyfill-corejs2 (0.3.3~0~20220913+ds1-1) ...
Setting up node-define-properties (1.2.1+~cs2.2.3-1) ...
Setting up libwww-perl (6.77-1) ...
Setting up libjs-util (0.12.5+~1.0.10-1) ...
Setting up node-babel-plugin-polyfill-regenerator (0.4.1~0~20220913+ds1-1) ...
7[50;0f[42m[30mProgress: [ 98%][49m[39m [████████████████████████████████████████████████████████████████████████████▍ ] 8Setting up node-babel7 (7.20.15+ds1+~cs214.269.168-7) ...
update-alternatives: using /usr/bin/babeljs-7 to provide /usr/bin/babeljs (babeljs) in auto mode
update-alternatives: using /usr/bin/babeljs-7-external-helpers to provide /usr/bin/babeljs-external-helpers (babeljs-external-helpers) in auto mode
update-alternatives: using /usr/bin/babeljs-7-node to provide /usr/bin/babeljs-node (babeljs-node) in auto mode
update-alternatives: using /usr/bin/babeljs-7-parser to provide /usr/bin/babeljs-parser (babeljs-parser) in auto mode
Setting up node-debbundle-es-to-primitive (1.2.1+~cs9.7.25-2) ...
Setting up node-es-abstract (1.20.4+~cs26.27.47-2) ...
Setting up libxml-parser-perl (2.47-1build3) ...
Setting up node-webassemblyjs (1.11.4+dfsg+~cs10.11.17-2) ...
Setting up libxml-twig-perl (1:3.52-3) ...
Setting up libnet-dbus-perl (1.2.0-2build3) ...
Setting up node-util (0.12.5+~1.0.10-1) ...
Setting up node-babel-plugin-lodash (3.3.4+~cs2.0.1-7) ...
Setting up node-jest-debbundle (29.6.2~ds1+~cs73.45.28-5) ...
7[50;0f[42m[30mProgress: [ 99%][49m[39m [█████████████████████████████████████████████████████████████████████████████▏] 8Setting up node-assert (2.0.0+~cs3.9.8-2) ...
Setting up webpack (5.76.1+dfsg2+~cs10.8.15-3) ...
Setting up node-parse-json (5.2.0+~cs5.1.7-2) ...
Setting up node-read-pkg (5.2.0-2) ...
Setting up node-istanbul (0.4.5+repack10+~cs98.25.59-2) ...
Setting up node-tape (5.6.1+~cs8.20.19-2) ...
Setting up node-css-loader (6.8.1+~cs14.0.17-1) ...
Setting up node-tap (16.3.7+ds1+~cs50.9.19-7) ...
Setting up node-deep-equal (2.2.3+~cs43.15.94-1) ...
Setting up npm (9.2.0~ds1-3) ...
Processing triggers for libc-bin (2.40-1ubuntu3.1) ...
Processing triggers for man-db (2.12.1-3) ...
Processing triggers for mailcap (3.72ubuntu1) ...

7[0;50r8[1A[JScanning processes... [                                                                            ]Scanning processes... [                                                                            ]Scanning processes... [                                                                            ]Scanning processes... [=                                                                           ]Scanning processes... [=                                                                           ]Scanning processes... [==                                                                          ]Scanning processes... [==                                                                          ]Scanning processes... [===                                                                         ]Scanning processes... [===                                                                         ]Scanning processes... [===                                                                         ]Scanning processes... [====                                                                        ]Scanning processes... [====                                                                        ]Scanning processes... [=====                                                                       ]Scanning processes... [=====                                                                       ]Scanning processes... [======                                                                      ]Scanning processes... [======                                                                      ]Scanning processes... [======                                                                      ]Scanning processes... [=======                                                                     ]Scanning processes... [=======                                                                     ]Scanning processes... [========                                                                    ]Scanning processes... [========                                                                    ]Scanning processes... [=========                                                                   ]Scanning processes... [=========                                                                   ]Scanning processes... [=========                                                                   ]Scanning processes... [==========                                                                  ]Scanning processes... [==========                                                                  ]Scanning processes... [===========                                                                 ]Scanning processes... [===========                                                                 ]Scanning processes... [============                                                                ]Scanning processes... [============                                                                ]Scanning processes... [============                                                                ]Scanning processes... [=============                                                               ]Scanning processes... [=============                                                               ]Scanning processes... [==============                                                              ]Scanning processes... [==============                                                              ]Scanning processes... [===============                                                             ]Scanning processes... [===============                                                             ]Scanning processes... [===============                                                             ]Scanning processes... [================                                                            ]Scanning processes... [================                                                            ]Scanning processes... [=================                                                           ]Scanning processes... [=================                                                           ]Scanning processes... [==================                                                          ]Scanning processes... [==================                                                          ]Scanning processes... [===================                                                         ]Scanning processes... [===================                                                         ]Scanning processes... [===================                                                         ]Scanning processes... [====================                                                        ]Scanning processes... [====================                                                        ]Scanning processes... [=====================                                                       ]Scanning processes... [=====================                                                       ]Scanning processes... [======================                                                      ]Scanning processes... [======================                                                      ]Scanning processes... [======================                                                      ]Scanning processes... [=======================                                                     ]Scanning processes... [=======================                                                     ]Scanning processes... [========================                                                    ]Scanning processes... [========================                                                    ]Scanning processes... [=========================                                                   ]Scanning processes... [=========================                                                   ]Scanning processes... [=========================                                                   ]Scanning processes... [==========================                                                  ]Scanning processes... [==========================                                                  ]Scanning processes... [===========================                                                 ]Scanning processes... [===========================                                                 ]Scanning processes... [============================                                                ]Scanning processes... [============================                                                ]Scanning processes... [============================                                                ]Scanning processes... [=============================                                               ]Scanning processes... [=============================                                               ]Scanning processes... [==============================                                              ]Scanning processes... [==============================                                              ]Scanning processes... [===============================                                             ]Scanning processes... [===============================                                             ]Scanning processes... [===============================                                             ]Scanning processes... [================================                                            ]Scanning processes... [================================                                            ]Scanning processes... [=================================                                           ]Scanning processes... [=================================                                           ]Scanning processes... [==================================                                          ]Scanning processes... [==================================                                          ]Scanning processes... [==================================                                          ]Scanning processes... [===================================                                         ]Scanning processes... [===================================                                         ]Scanning processes... [====================================                                        ]Scanning processes... [====================================                                        ]Scanning processes... [=====================================                                       ]Scanning processes... [=====================================                                       ]Scanning processes... [======================================                                      ]Scanning processes... [======================================                                      ]Scanning processes... [======================================                                      ]Scanning processes... [=======================================                                     ]Scanning processes... [=======================================                                     ]Scanning processes... [========================================                                    ]Scanning processes... [========================================                                    ]Scanning processes... [=========================================                                   ]Scanning processes... [=========================================                                   ]Scanning processes... [=========================================                                   ]Scanning processes... [==========================================                                  ]Scanning processes... [==========================================                                  ]Scanning processes... [===========================================                                 ]Scanning processes... [===========================================                                 ]Scanning processes... [============================================                                ]Scanning processes... [============================================                                ]Scanning processes... [============================================                                ]Scanning processes... [=============================================                               ]Scanning processes... [=============================================                               ]Scanning processes... [==============================================                              ]Scanning processes... [==============================================                              ]Scanning processes... [===============================================                             ]Scanning processes... [===============================================                             ]Scanning processes... [===============================================                             ]Scanning processes... [================================================                            ]Scanning processes... [================================================                            ]Scanning processes... [=================================================                           ]Scanning processes... [=================================================                           ]Scanning processes... [==================================================                          ]Scanning processes... [==================================================                          ]Scanning processes... [==================================================                          ]Scanning processes... [===================================================                         ]Scanning processes... [===================================================                         ]Scanning processes... [====================================================                        ]Scanning processes... [====================================================                        ]Scanning processes... [=====================================================                       ]Scanning processes... [=====================================================                       ]Scanning processes... [=====================================================                       ]Scanning processes... [======================================================                      ]Scanning processes... [======================================================                      ]Scanning processes... [=======================================================                     ]Scanning processes... [=======================================================                     ]Scanning processes... [========================================================                    ]Scanning processes... [========================================================                    ]Scanning processes... [=========================================================                   ]Scanning processes... [=========================================================                   ]Scanning processes... [=========================================================                   ]Scanning processes... [==========================================================                  ]Scanning processes... [==========================================================                  ]Scanning processes... [===========================================================                 ]Scanning processes... [===========================================================                 ]Scanning processes... [============================================================                ]Scanning processes... [============================================================                ]Scanning processes... [============================================================                ]Scanning processes... [=============================================================               ]Scanning processes... [=============================================================               ]Scanning processes... [==============================================================              ]Scanning processes... [==============================================================              ]Scanning processes... [===============================================================             ]Scanning processes... [===============================================================             ]Scanning processes... [===============================================================             ]Scanning processes... [================================================================            ]Scanning processes... [================================================================            ]Scanning processes... [=================================================================           ]Scanning processes... [=================================================================           ]Scanning processes... [==================================================================          ]Scanning processes... [==================================================================          ]Scanning processes... [==================================================================          ]Scanning processes... [===================================================================         ]Scanning processes... [===================================================================         ]Scanning processes... [====================================================================        ]Scanning processes... [====================================================================        ]Scanning processes... [=====================================================================       ]Scanning processes... [=====================================================================       ]Scanning processes... [=====================================================================       ]Scanning processes... [======================================================================      ]Scanning processes... [======================================================================      ]Scanning processes... [=======================================================================     ]Scanning processes... [=======================================================================     ]Scanning processes... [========================================================================    ]Scanning processes... [========================================================================    ]Scanning processes... [========================================================================    ]Scanning processes... [=========================================================================   ]Scanning processes... [=========================================================================   ]Scanning processes... [==========================================================================  ]Scanning processes... [==========================================================================  ]Scanning processes... [=========================================================================== ]Scanning processes... [=========================================================================== ]Scanning processes... [============================================================================]Scanning processes...                                                                               
Scanning candidates... [                                                                           ]Scanning candidates... [=======                                                                    ]Scanning candidates... [===============                                                            ]Scanning candidates... [======================                                                     ]Scanning candidates... [==============================                                             ]Scanning candidates... [=====================================                                      ]Scanning candidates... [=============================================                              ]Scanning candidates... [====================================================                       ]Scanning candidates... [============================================================               ]Scanning candidates... [===================================================================        ]Scanning candidates... [===========================================================================]Scanning candidates...                                                                              
Scanning linux images... [                                                                         ]Scanning linux images... [==================                                                       ]Scanning linux images... [====================================                                     ]Scanning linux images... [======================================================                   ]Scanning linux images... [=========================================================================]Scanning linux images...                                                                            

Running kernel seems to be up-to-date.

Restarting services...

Service restarts being deferred:
 systemctl restart emergency.service
 systemctl restart getty@tty1.service
 systemctl restart systemd-logind.service
 systemctl restart unattended-upgrades.service

No containers need to be restarted.

User sessions running outdated binaries:
 john @ session #26870: bash[1816939], su[1816938,1816953]
 john @ session #40851: python3[2960611]
 john @ user manager service: systemd[1812918]

No VM guests are running outdated hypervisor (qemu) binaries on this host.
[?2004hjohn@rigler:~/mnt/chisel$ sudo apt install npmnpx --yes --package=node@24 -c   'python3 ~/mnt/chisel/tools/relocate_js.py --apply'
[?2004l[?25l([100;90m⠂⠂⠂⠂⠂⠂⠂⠂⠂⠂⠂⠂⠂⠂⠂⠂⠂⠂[0m) ⠇ idealTree:387698761821791d: [7msill[0m [35midealTree[0m buildDeps[0m[K([100;90m⠂⠂⠂⠂⠂⠂⠂⠂⠂⠂⠂⠂⠂⠂⠂⠂⠂⠂[0m) ⠇ idealTree:387698761821791d: [7msill[0m [35midealTree[0m buildDeps[0m[K([107;97m#########[0m[100;90m⠂⠂⠂⠂⠂⠂⠂⠂⠂[0m) ⠴ reify:node: [7msill[0m [35maudit[0m bulk request { node: [ '24.24.0' ], 'node-bin-setup':[0m[K([107;97m#########[0m[100;90m⠂⠂⠂⠂⠂⠂⠂⠂⠂[0m) ⠋ reify:node: [7msill[0m [35maudit[0m bulk request { node: [ '24.24.0' ], 'node-bin-setup':[0m[K([107;97m##################[0m) ⠇ reify:node-bin-setup: [32;40mhttp[0m [35mfetch[0m GET 200 https://registry.npmjs.org/node-bin[0m[K([107;97m##################[0m) ⠇ reify:node-bin-setup: [32;40mhttp[0m [35mfetch[0m GET 200 https://registry.npmjs.org/node-bin[0m[K([107;97m##################[0m) ⠇ reify:node-bin-setup: [32;40mhttp[0m [35mfetch[0m GET 200 https://registry.npmjs.org/node-bin[0m[K([107;97m##################[0m) ⠇ reify:node-bin-setup: [32;40mhttp[0m [35mfetch[0m GET 200 https://registry.npmjs.org/node-bin[0m[K([107;97m##################[0m) ⠇ reify:node-bin-setup: [32;40mhttp[0m [35mfetch[0m GET 200 https://registry.npmjs.org/node-bin[0m[K([107;97m##################[0m) ⠇ reify:node-bin-setup: [32;40mhttp[0m [35mfetch[0m GET 200 https://registry.npmjs.org/node-bin[0m[K([107;97m##################[0m) ⠇ reify:node-bin-setup: [32;40mhttp[0m [35mfetch[0m GET 200 https://registry.npmjs.org/node-bin[0m[K([107;97m##################[0m) ⠇ reify:node-bin-setup: [32;40mhttp[0m [35mfetch[0m GET 200 https://registry.npmjs.org/node-bin[0m[K([107;97m##################[0m) ⠇ reify:node-bin-setup: [32;40mhttp[0m [35mfetch[0m GET 200 https://registry.npmjs.org/node-bin[0m[K([107;97m##################[0m) ⠇ reify:node-bin-setup: [32;40mhttp[0m [35mfetch[0m GET 200 https://registry.npmjs.org/node-bin[0m[K([107;97m##################[0m) ⠇ reify:node-bin-setup: [32;40mhttp[0m [35mfetch[0m GET 200 https://registry.npmjs.org/node-bin[0m[K([107;97m##################[0m) ⠇ reify:node-bin-setup: [32;40mhttp[0m [35mfetch[0m GET 200 https://registry.npmjs.org/node-bin[0m[K([107;97m##################[0m) ⠇ reify:node-bin-setup: [32;40mhttp[0m [35mfetch[0m GET 200 https://registry.npmjs.org/node-bin[0m[K([107;97m##################[0m) ⠇ reify:node-bin-setup: [32;40mhttp[0m [35mfetch[0m GET 200 https://registry.npmjs.org/node-bin[0m[K([107;97m##################[0m) ⠇ reify:node-bin-setup: [32;40mhttp[0m [35mfetch[0m GET 200 https://registry.npmjs.org/node-bin[0m[K([107;97m##################[0m) ⠇ reify:node-bin-setup: [32;40mhttp[0m [35mfetch[0m GET 200 https://registry.npmjs.org/node-bin[0m[K([107;97m##################[0m) ⠇ reify:node-bin-setup: [32;40mhttp[0m [35mfetch[0m GET 200 https://registry.npmjs.org/node-bin[0m[K([107;97m##################[0m) ⠇ reify:node-bin-setup: [32;40mhttp[0m [35mfetch[0m GET 200 https://registry.npmjs.org/node-bin[0m[K([107;97m##################[0m) ⠇ reify:node-bin-setup: [32;40mhttp[0m [35mfetch[0m GET 200 https://registry.npmjs.org/node-bin[0m[K([107;97m##################[0m) ⠇ reify:node-bin-setup: [32;40mhttp[0m [35mfetch[0m GET 200 https://registry.npmjs.org/node-bin[0m[K([107;97m##################[0m) ⠇ reify:node-bin-setup: [32;40mhttp[0m [35mfetch[0m GET 200 https://registry.npmjs.org/node-bin[0m[K([107;97m##################[0m) ⠇ reify:node-bin-setup: [32;40mhttp[0m [35mfetch[0m GET 200 https://registry.npmjs.org/node-bin[0m[K([107;97m##################[0m) ⠇ reify:node-bin-setup: [32;40mhttp[0m [35mfetch[0m GET 200 https://registry.npmjs.org/node-bin[0m[K([107;97m##################[0m) ⠇ reify:node-bin-setup: [32;40mhttp[0m [35mfetch[0m GET 200 https://registry.npmjs.org/node-bin[0m[K([107;97m##################[0m) ⠇ reify:node-bin-setup: [32;40mhttp[0m [35mfetch[0m GET 200 https://registry.npmjs.org/node-bin[0m[K([107;97m##################[0m) ⠇ reify:node-bin-setup: [32;40mhttp[0m [35mfetch[0m GET 200 https://registry.npmjs.org/node-bin[0m[K([107;97m##################[0m) ⠇ reify:node-bin-setup: [32;40mhttp[0m [35mfetch[0m GET 200 https://registry.npmjs.org/node-bin[0m[K([107;97m##################[0m) ⠇ reify:node-bin-setup: [32;40mhttp[0m [35mfetch[0m GET 200 https://registry.npmjs.org/node-bin[0m[K([107;97m##################[0m) ⠇ reify:node-bin-setup: [32;40mhttp[0m [35mfetch[0m GET 200 https://registry.npmjs.org/node-bin[0m[K([107;97m##################[0m) ⠇ reify:node-bin-setup: [32;40mhttp[0m [35mfetch[0m GET 200 https://registry.npmjs.org/node-bin[0m[K([107;97m##################[0m) ⠇ reify:node-bin-setup: [32;40mhttp[0m [35mfetch[0m GET 200 https://registry.npmjs.org/node-bin[0m[K([107;97m##################[0m) ⠇ reify:node-bin-setup: [32;40mhttp[0m [35mfetch[0m GET 200 https://registry.npmjs.org/node-bin[0m[K([107;97m##################[0m) ⠇ reify:node-bin-setup: [32;40mhttp[0m [35mfetch[0m GET 200 https://registry.npmjs.org/node-bin[0m[K([107;97m##################[0m) ⠇ reify:node-bin-setup: [32;40mhttp[0m [35mfetch[0m GET 200 https://registry.npmjs.org/node-bin[0m[K([107;97m##################[0m) ⠇ reify:node-bin-setup: [32;40mhttp[0m [35mfetch[0m GET 200 https://registry.npmjs.org/node-bin[0m[K([107;97m##################[0m) ⠇ reify:node-bin-setup: [32;40mhttp[0m [35mfetch[0m GET 200 https://registry.npmjs.org/node-bin[0m[K([107;97m##################[0m) ⠇ reify:node-bin-setup: [32;40mhttp[0m [35mfetch[0m GET 200 https://registry.npmjs.org/node-bin[0m[K([107;97m##################[0m) ⠇ reify:node-bin-setup: [32;40mhttp[0m [35mfetch[0m GET 200 https://registry.npmjs.org/node-bin[0m[K([107;97m##################[0m) ⠇ reify:node-bin-setup: [32;40mhttp[0m [35mfetch[0m GET 200 https://registry.npmjs.org/node-bin[0m[K([107;97m##################[0m) ⠇ reify:node-bin-setup: [32;40mhttp[0m [35mfetch[0m GET 200 https://registry.npmjs.org/node-bin[0m[K([107;97m##################[0m) ⠇ reify:node-bin-setup: [32;40mhttp[0m [35mfetch[0m GET 200 https://registry.npmjs.org/node-bin[0m[K([107;97m##################[0m) ⠇ reify:node-bin-setup: [32;40mhttp[0m [35mfetch[0m GET 200 https://registry.npmjs.org/node-bin[0m[K([107;97m##################[0m) ⠇ reify:node-bin-setup: [32;40mhttp[0m [35mfetch[0m GET 200 https://registry.npmjs.org/node-bin[0m[K([107;97m##################[0m) ⠇ reify:node-bin-setup: [32;40mhttp[0m [35mfetch[0m GET 200 https://registry.npmjs.org/node-bin[0m[K([107;97m##################[0m) ⠇ reify:node-bin-setup: [32;40mhttp[0m [35mfetch[0m GET 200 https://registry.npmjs.org/node-bin[0m[K([107;97m##################[0m) ⠇ reify:node-bin-setup: [32;40mhttp[0m [35mfetch[0m GET 200 https://registry.npmjs.org/node-bin[0m[K([107;97m##################[0m) ⠇ reify:node-bin-setup: [32;40mhttp[0m [35mfetch[0m GET 200 https://registry.npmjs.org/node-bin[0m[K([107;97m##################[0m) ⠇ reify:node-bin-setup: [32;40mhttp[0m [35mfetch[0m GET 200 https://registry.npmjs.org/node-bin[0m[K([107;97m##################[0m) ⠇ reify:node-bin-setup: [32;40mhttp[0m [35mfetch[0m GET 200 https://registry.npmjs.org/node-bin[0m[K([107;97m##################[0m) ⠇ reify:node-bin-setup: [32;40mhttp[0m [35mfetch[0m GET 200 https://registry.npmjs.org/node-bin[0m[K([107;97m##################[0m) ⠇ reify:node-bin-setup: [32;40mhttp[0m [35mfetch[0m GET 200 https://registry.npmjs.org/node-bin[0m[K([107;97m##################[0m) ⠇ reify:node-bin-setup: [32;40mhttp[0m [35mfetch[0m GET 200 https://registry.npmjs.org/node-bin[0m[K([107;97m##################[0m) ⠇ reify:node-bin-setup: [32;40mhttp[0m [35mfetch[0m GET 200 https://registry.npmjs.org/node-bin[0m[K([107;97m##################[0m) ⠇ reify:node-bin-setup: [32;40mhttp[0m [35mfetch[0m GET 200 https://registry.npmjs.org/node-bin[0m[K([107;97m##################[0m) ⠇ reify:node-bin-setup: [32;40mhttp[0m [35mfetch[0m GET 200 https://registry.npmjs.org/node-bin[0m[K([107;97m##################[0m) ⠇ reify:node-bin-setup: [32;40mhttp[0m [35mfetch[0m GET 200 https://registry.npmjs.org/node-bin[0m[K([107;97m##################[0m) ⠇ reify:node-bin-setup: [32;40mhttp[0m [35mfetch[0m GET 200 https://registry.npmjs.org/node-bin[0m[K([107;97m##################[0m) ⠇ reify:node-bin-setup: [32;40mhttp[0m [35mfetch[0m GET 200 https://registry.npmjs.org/node-bin[0m[K([107;97m##################[0m) ⠇ reify:node-bin-setup: [32;40mhttp[0m [35mfetch[0m GET 200 https://registry.npmjs.org/node-bin[0m[K([107;97m##################[0m) ⠇ reify:node-bin-setup: [32;40mhttp[0m [35mfetch[0m GET 200 https://registry.npmjs.org/node-bin[0m[K([107;97m##################[0m) ⠇ reify:node-bin-setup: [32;40mhttp[0m [35mfetch[0m GET 200 https://registry.npmjs.org/node-bin[0m[K([107;97m##################[0m) ⠇ reify:node-bin-setup: [32;40mhttp[0m [35mfetch[0m GET 200 https://registry.npmjs.org/node-bin[0m[K([107;97m##################[0m) ⠇ reify:node-bin-setup: [32;40mhttp[0m [35mfetch[0m GET 200 https://registry.npmjs.org/node-bin[0m[K([107;97m##################[0m) ⠇ reify:node-bin-setup: [32;40mhttp[0m [35mfetch[0m GET 200 https://registry.npmjs.org/node-bin[0m[K([107;97m##################[0m) ⠇ reify:node-bin-setup: [32;40mhttp[0m [35mfetch[0m GET 200 https://registry.npmjs.org/node-bin[0m[K([107;97m##################[0m) ⠇ reify:node-bin-setup: [32;40mhttp[0m [35mfetch[0m GET 200 https://registry.npmjs.org/node-bin[0m[K([107;97m##################[0m) ⠇ reify:node-bin-setup: [32;40mhttp[0m [35mfetch[0m GET 200 https://registry.npmjs.org/node-bin[0m[K([107;97m##################[0m) ⠇ reify:node-bin-setup: [32;40mhttp[0m [35mfetch[0m GET 200 https://registry.npmjs.org/node-bin[0m[K([107;97m##################[0m) ⠇ reify:node-bin-setup: [32;40mhttp[0m [35mfetch[0m GET 200 https://registry.npmjs.org/node-bin[0m[K([107;97m##################[0m) ⠇ reify:node-bin-setup: [32;40mhttp[0m [35mfetch[0m GET 200 https://registry.npmjs.org/node-bin[0m[K([107;97m##################[0m) ⠇ reify:node-bin-setup: [32;40mhttp[0m [35mfetch[0m GET 200 https://registry.npmjs.org/node-bin[0m[K([107;97m##################[0m) ⠇ reify:node-bin-setup: [32;40mhttp[0m [35mfetch[0m GET 200 https://registry.npmjs.org/node-bin[0m[K([107;97m##################[0m) ⠇ reify:node-bin-setup: [32;40mhttp[0m [35mfetch[0m GET 200 https://registry.npmjs.org/node-bin[0m[K([107;97m##################[0m) ⠇ reify:node-bin-setup: [32;40mhttp[0m [35mfetch[0m GET 200 https://registry.npmjs.org/node-bin[0m[K([107;97m##################[0m) ⠇ reify:node-bin-setup: [32;40mhttp[0m [35mfetch[0m GET 200 https://registry.npmjs.org/node-bin[0m[K([107;97m##################[0m) ⠇ reify:node-bin-setup: [32;40mhttp[0m [35mfetch[0m GET 200 https://registry.npmjs.org/node-bin[0m[K([107;97m##################[0m) ⠇ reify:node-bin-setup: [32;40mhttp[0m [35mfetch[0m GET 200 https://registry.npmjs.org/node-bin[0m[K([107;97m##################[0m) ⠇ reify:node-bin-setup: [32;40mhttp[0m [35mfetch[0m GET 200 https://registry.npmjs.org/node-bin[0m[K([107;97m##################[0m) ⠇ reify:node-bin-setup: [32;40mhttp[0m [35mfetch[0m GET 200 https://registry.npmjs.org/node-bin[0m[K([107;97m##################[0m) ⠇ reify:node-bin-setup: [32;40mhttp[0m [35mfetch[0m GET 200 https://registry.npmjs.org/node-bin[0m[K([107;97m##################[0m) ⠇ reify:node-bin-setup: [32;40mhttp[0m [35mfetch[0m GET 200 https://registry.npmjs.org/node-bin[0m[K([107;97m##################[0m) ⠇ reify:node-bin-setup: [32;40mhttp[0m [35mfetch[0m GET 200 https://registry.npmjs.org/node-bin[0m[K([107;97m##################[0m) ⠇ reify:node-bin-setup: [32;40mhttp[0m [35mfetch[0m GET 200 https://registry.npmjs.org/node-bin[0m[K([107;97m##################[0m) ⠇ reify:node-bin-setup: [32;40mhttp[0m [35mfetch[0m GET 200 https://registry.npmjs.org/node-bin[0m[K([107;97m##################[0m) ⠇ reify:node-bin-setup: [32;40mhttp[0m [35mfetch[0m GET 200 https://registry.npmjs.org/node-bin[0m[K([107;97m##################[0m) ⠇ reify:node-bin-setup: [32;40mhttp[0m [35mfetch[0m GET 200 https://registry.npmjs.org/node-bin[0m[K([107;97m##################[0m) ⠇ reify:node-bin-setup: [32;40mhttp[0m [35mfetch[0m GET 200 https://registry.npmjs.org/node-bin[0m[K([107;97m##################[0m) ⠇ reify:node-bin-setup: [32;40mhttp[0m [35mfetch[0m GET 200 https://registry.npmjs.org/node-bin[0m[K([107;97m##################[0m) ⠇ reify:node-bin-setup: [32;40mhttp[0m [35mfetch[0m GET 200 https://registry.npmjs.org/node-bin[0m[K([107;97m##################[0m) ⠇ reify:node-bin-setup: [32;40mhttp[0m [35mfetch[0m GET 200 https://registry.npmjs.org/node-bin[0m[K([107;97m##################[0m) ⠇ reify:node-bin-setup: [32;40mhttp[0m [35mfetch[0m GET 200 https://registry.npmjs.org/node-bin[0m[K([107;97m##################[0m) ⠇ reify:node-bin-setup: [32;40mhttp[0m [35mfetch[0m GET 200 https://registry.npmjs.org/node-bin[0m[K([107;97m##################[0m) ⠇ reify:node-bin-setup: [32;40mhttp[0m [35mfetch[0m GET 200 https://registry.npmjs.org/node-bin[0m[K([107;97m##################[0m) ⠇ reify:node-bin-setup: [32;40mhttp[0m [35mfetch[0m GET 200 https://registry.npmjs.org/node-bin[0m[K([107;97m##################[0m) ⠇ reify:node-bin-setup: [32;40mhttp[0m [35mfetch[0m GET 200 https://registry.npmjs.org/node-bin[0m[K([107;97m##################[0m) ⠇ reify:node-bin-setup: [32;40mhttp[0m [35mfetch[0m GET 200 https://registry.npmjs.org/node-bin[0m[K([107;97m##################[0m) ⠇ reify:node-bin-setup: [32;40mhttp[0m [35mfetch[0m GET 200 https://registry.npmjs.org/node-bin[0m[K([107;97m##################[0m) ⠇ reify:node-bin-setup: [32;40mhttp[0m [35mfetch[0m GET 200 https://registry.npmjs.org/node-bin[0m[K([107;97m##################[0m) ⠇ reify:node-bin-setup: [32;40mhttp[0m [35mfetch[0m GET 200 https://registry.npmjs.org/node-bin[0m[K([107;97m##################[0m) ⠇ reify:node-bin-setup: [32;40mhttp[0m [35mfetch[0m GET 200 https://registry.npmjs.org/node-bin[0m[K([107;97m##################[0m) ⠇ reify:node-bin-setup: [32;40mhttp[0m [35mfetch[0m GET 200 https://registry.npmjs.org/node-bin[0m[K([107;97m##################[0m) ⠇ reify:node-bin-setup: [32;40mhttp[0m [35mfetch[0m GET 200 https://registry.npmjs.org/node-bin[0m[K([107;97m##################[0m) ⠇ reify:node-bin-setup: [32;40mhttp[0m [35mfetch[0m GET 200 https://registry.npmjs.org/node-bin[0m[K([107;97m##################[0m) ⠇ reify:node-bin-setup: [32;40mhttp[0m [35mfetch[0m GET 200 https://registry.npmjs.org/node-bin[0m[K([107;97m##################[0m) ⠇ reify:node-bin-setup: [32;40mhttp[0m [35mfetch[0m GET 200 https://registry.npmjs.org/node-bin[0m[K([107;97m##################[0m) ⠇ reify:node-bin-setup: [32;40mhttp[0m [35mfetch[0m GET 200 https://registry.npmjs.org/node-bin[0m[K([107;97m##################[0m) ⠇ reify:node-bin-setup: [32;40mhttp[0m [35mfetch[0m GET 200 https://registry.npmjs.org/node-bin[0m[K([107;97m##################[0m) ⠇ reify:node-bin-setup: [32;40mhttp[0m [35mfetch[0m GET 200 https://registry.npmjs.org/node-bin[0m[K([107;97m##################[0m) ⠇ reify:node-bin-setup: [32;40mhttp[0m [35mfetch[0m GET 200 https://registry.npmjs.org/node-bin[0m[K([107;97m##################[0m) ⠇ reify:node-bin-setup: [32;40mhttp[0m [35mfetch[0m GET 200 https://registry.npmjs.org/node-bin[0m[K([107;97m##################[0m) ⠇ reify:node-bin-setup: [32;40mhttp[0m [35mfetch[0m GET 200 https://registry.npmjs.org/node-bin[0m[K([107;97m##################[0m) ⠇ reify:node-bin-setup: [32;40mhttp[0m [35mfetch[0m GET 200 https://registry.npmjs.org/node-bin[0m[K([107;97m##################[0m) ⠇ reify:node-bin-setup: [32;40mhttp[0m [35mfetch[0m GET 200 https://registry.npmjs.org/node-bin[0m[K([107;97m##################[0m) ⠇ reify:node-bin-setup: [32;40mhttp[0m [35mfetch[0m GET 200 https://registry.npmjs.org/node-bin[0m[K([107;97m##################[0m) ⠇ reify:node-bin-setup: [32;40mhttp[0m [35mfetch[0m GET 200 https://registry.npmjs.org/node-bin[0m[K([107;97m##################[0m) ⠇ reify:node-bin-setup: [32;40mhttp[0m [35mfetch[0m GET 200 https://registry.npmjs.org/node-bin[0m[K([107;97m##################[0m) ⠇ reify:node-bin-setup: [32;40mhttp[0m [35mfetch[0m GET 200 https://registry.npmjs.org/node-bin[0m[K([107;97m##################[0m) ⠇ reify:node-bin-setup: [32;40mhttp[0m [35mfetch[0m GET 200 https://registry.npmjs.org/node-bin[0m[K([107;97m##################[0m) ⠇ reify:node-bin-setup: [32;40mhttp[0m [35mfetch[0m GET 200 https://registry.npmjs.org/node-bin[0m[K([107;97m##################[0m) ⠇ reify:node-bin-setup: [32;40mhttp[0m [35mfetch[0m GET 200 https://registry.npmjs.org/node-bin[0m[K([107;97m##################[0m) ⠇ reify:node-bin-setup: [32;40mhttp[0m [35mfetch[0m GET 200 https://registry.npmjs.org/node-bin[0m[K([107;97m##################[0m) ⠇ reify:node-bin-setup: [32;40mhttp[0m [35mfetch[0m GET 200 https://registry.npmjs.org/node-bin[0m[K([107;97m##################[0m) ⠇ reify:node-bin-setup: [32;40mhttp[0m [35mfetch[0m GET 200 https://registry.npmjs.org/node-bin[0m[K([107;97m##################[0m) ⠇ reify:node-bin-setup: [32;40mhttp[0m [35mfetch[0m GET 200 https://registry.npmjs.org/node-bin[0m[K([107;97m##################[0m) ⠇ reify:node-bin-setup: [32;40mhttp[0m [35mfetch[0m GET 200 https://registry.npmjs.org/node-bin[0m[K([107;97m##################[0m) ⠇ reify:node-bin-setup: [32;40mhttp[0m [35mfetch[0m GET 200 https://registry.npmjs.org/node-bin[0m[K([107;97m##################[0m) ⠇ reify:node-bin-setup: [32;40mhttp[0m [35mfetch[0m GET 200 https://registry.npmjs.org/node-bin[0m[K([107;97m##################[0m) ⠇ reify:node-bin-setup: [32;40mhttp[0m [35mfetch[0m GET 200 https://registry.npmjs.org/node-bin[0m[K([107;97m##################[0m) ⠇ reify:node-bin-setup: [32;40mhttp[0m [35mfetch[0m GET 200 https://registry.npmjs.org/node-bin[0m[K([107;97m##################[0m) ⠇ reify:node-bin-setup: [32;40mhttp[0m [35mfetch[0m GET 200 https://registry.npmjs.org/node-bin[0m[K([107;97m##################[0m) ⠇ reify:node-bin-setup: [32;40mhttp[0m [35mfetch[0m GET 200 https://registry.npmjs.org/node-bin[0m[K([107;97m##################[0m) ⠇ reify:node-bin-setup: [32;40mhttp[0m [35mfetch[0m GET 200 https://registry.npmjs.org/node-bin[0m[K([107;97m##################[0m) ⠇ reify:node-bin-setup: [32;40mhttp[0m [35mfetch[0m GET 200 https://registry.npmjs.org/node-bin[0m[K([107;97m##################[0m) ⠇ reify:node-bin-setup: [32;40mhttp[0m [35mfetch[0m GET 200 https://registry.npmjs.org/node-bin[0m[K([107;97m##################[0m) ⠇ reify:node-bin-setup: [32;40mhttp[0m [35mfetch[0m GET 200 https://registry.npmjs.org/node-bin[0m[K([107;97m##################[0m) ⠇ reify:node-bin-setup: [32;40mhttp[0m [35mfetch[0m GET 200 https://registry.npmjs.org/node-bin[0m[K([107;97m##################[0m) ⠇ reify:node-bin-setup: [32;40mhttp[0m [35mfetch[0m GET 200 https://registry.npmjs.org/node-bin[0m[K([107;97m##################[0m) ⠇ reify:node-bin-setup: [32;40mhttp[0m [35mfetch[0m GET 200 https://registry.npmjs.org/node-bin[0m[K([107;97m##################[0m) ⠇ reify:node-bin-setup: [32;40mhttp[0m [35mfetch[0m GET 200 https://registry.npmjs.org/node-bin[0m[K([107;97m##################[0m) ⠇ reify:node-bin-setup: [32;40mhttp[0m [35mfetch[0m GET 200 https://registry.npmjs.org/node-bin[0m[K([107;97m##################[0m) ⠇ reify:node-bin-setup: [32;40mhttp[0m [35mfetch[0m GET 200 https://registry.npmjs.org/node-bin[0m[K([107;97m##################[0m) ⠇ reify:node-bin-setup: [32;40mhttp[0m [35mfetch[0m GET 200 https://registry.npmjs.org/node-bin[0m[K([107;97m##################[0m) ⠇ reify:node-bin-setup: [32;40mhttp[0m [35mfetch[0m GET 200 https://registry.npmjs.org/node-bin[0m[K([107;97m##################[0m) ⠇ reify:node-bin-setup: [32;40mhttp[0m [35mfetch[0m GET 200 https://registry.npmjs.org/node-bin[0m[K([107;97m##################[0m) ⠇ reify:node-bin-setup: [32;40mhttp[0m [35mfetch[0m GET 200 https://registry.npmjs.org/node-bin[0m[K([107;97m##################[0m) ⠇ reify:node-bin-setup: [32;40mhttp[0m [35mfetch[0m GET 200 https://registry.npmjs.org/node-bin[0m[K([107;97m##################[0m) ⠇ reify:node-bin-setup: [32;40mhttp[0m [35mfetch[0m GET 200 https://registry.npmjs.org/node-bin[0m[K([107;97m##################[0m) ⠇ reify:node-bin-setup: [32;40mhttp[0m [35mfetch[0m GET 200 https://registry.npmjs.org/node-bin[0m[K([107;97m##################[0m) ⠇ reify:node-bin-setup: [32;40mhttp[0m [35mfetch[0m GET 200 https://registry.npmjs.org/node-bin[0m[K([107;97m##################[0m) ⠇ reify:node-bin-setup: [32;40mhttp[0m [35mfetch[0m GET 200 https://registry.npmjs.org/node-bin[0m[K([107;97m##################[0m) ⠇ reify:node-bin-setup: [32;40mhttp[0m [35mfetch[0m GET 200 https://registry.npmjs.org/node-bin[0m[K([107;97m##################[0m) ⠇ reify:node-bin-setup: [32;40mhttp[0m [35mfetch[0m GET 200 https://registry.npmjs.org/node-bin[0m[K([107;97m##################[0m) ⠇ reify:node-bin-setup: [32;40mhttp[0m [35mfetch[0m GET 200 https://registry.npmjs.org/node-bin[0m[K[K[?25husage: relocate_js.py [-h] [--apply] [--plan]
relocate_js.py: error: Use a clean checkout; no local work will be overwritten
[?2004hjohn@rigler:~/mnt/chisel$ exit
[?2004lexit

Script done on 2026-12-10 23:16:06+00:00 [COMMAND_EXIT_CODE="2"]
