# Sources and licences

Written by `build.mjs`. The image and the packages hold unmodified Alpine Linux packages, each under its own licence.
"Recipe" is Alpine's build recipe at the commit the package was built from: it names the source it was built from and
holds Alpine's patches. Alpine keeps the source archives at <https://distfiles.alpinelinux.org/>.

The image starts from unkernel's Alpine image (0.3.0-261211-8c60aa6); its additions and their source are at
<https://github.com/pithings/unkernel> (GPL-2.0-or-later).

| Package | Version | Licence | Recipe | Project |
| --- | --- | --- | --- | --- |
| acl-libs | 2.3.2-r1 | LGPL-2.1-or-later AND GPL-2.0-or-later | [acl](https://gitlab.alpinelinux.org/alpine/aports/-/tree/8bac74716d06c84627ab02d101fd9d2bafd0a34c/) | https://savannah.nongnu.org/projects/acl |
| alpine-baselayout | 3.7.2-r1 | GPL-2.0-only | [alpine-baselayout](https://gitlab.alpinelinux.org/alpine/aports/-/tree/60a7585bbab2fa0f762504eb617dbca90216e31f/) | https://gitlab.alpinelinux.org/alpine/aports/-/tree/master/main/alpine-baselayout |
| alpine-baselayout-data | 3.7.2-r1 | GPL-2.0-only | [alpine-baselayout](https://gitlab.alpinelinux.org/alpine/aports/-/tree/60a7585bbab2fa0f762504eb617dbca90216e31f/) | https://gitlab.alpinelinux.org/alpine/aports/-/tree/master/main/alpine-baselayout |
| alpine-keys | 2.6-r0 | MIT | [alpine-keys](https://gitlab.alpinelinux.org/alpine/aports/-/tree/b9f23becced4d7b3ccc0fa0f28530243ccd314a0/) | https://alpinelinux.org |
| alpine-release | 3.24.4-r0 | MIT | [alpine-base](https://gitlab.alpinelinux.org/alpine/aports/-/tree/105b835acd9971b9770fb61f5a1ddcc133c180dc/) | https://alpinelinux.org |
| apk-tools | 3.0.9-r0 | GPL-2.0-only | [apk-tools](https://gitlab.alpinelinux.org/alpine/aports/-/tree/13685e8f2cf1c103cbba2fb9efcfcf19f4918df0/) | https://gitlab.alpinelinux.org/alpine/apk-tools |
| bash | 5.3.9-r1 | GPL-3.0-or-later | [bash](https://gitlab.alpinelinux.org/alpine/aports/-/tree/1522c3193610902d8493f9790a2755c11f21f26d/) | https://www.gnu.org/software/bash/bash.html |
| brotli-libs | 1.2.1-r0 | MIT | [brotli](https://gitlab.alpinelinux.org/alpine/aports/-/tree/8313352127992a9d82e2c2024494f6c38a4dffb4/) | https://github.com/google/brotli |
| busybox | 1.37.0-r31 | GPL-2.0-only | [busybox](https://gitlab.alpinelinux.org/alpine/aports/-/tree/c3ef5d10e6ef6528852c51f0564963e2f8c1be19/) | https://busybox.net/ |
| busybox-binsh | 1.37.0-r31 | GPL-2.0-only | [busybox](https://gitlab.alpinelinux.org/alpine/aports/-/tree/c3ef5d10e6ef6528852c51f0564963e2f8c1be19/) | https://busybox.net/ |
| c-ares | 1.34.9-r0 | MIT | [c-ares](https://gitlab.alpinelinux.org/alpine/aports/-/tree/50f178d7a4c30ea44b54b7d4731ab58558c38b14/) | https://c-ares.org/ |
| ca-certificates-bundle | 20261020-r0 | MPL-2.0 AND MIT | [ca-certificates](https://gitlab.alpinelinux.org/alpine/aports/-/tree/e78f5987166c6ffbe23f6472e2e8f040298fe2da/) | https://www.mozilla.org/en-US/about/governance/policies/security-group/certs/ |
| coreutils | 9.11-r0 | GPL-3.0-or-later | [coreutils](https://gitlab.alpinelinux.org/alpine/aports/-/tree/8e261cdab4fd1bc77881cbff73b9ea962e9bd49f/) | https://www.gnu.org/software/coreutils/ |
| coreutils-env | 9.11-r0 | GPL-3.0-or-later | [coreutils](https://gitlab.alpinelinux.org/alpine/aports/-/tree/8e261cdab4fd1bc77881cbff73b9ea962e9bd49f/) | https://www.gnu.org/software/coreutils/ |
| coreutils-fmt | 9.11-r0 | GPL-3.0-or-later | [coreutils](https://gitlab.alpinelinux.org/alpine/aports/-/tree/8e261cdab4fd1bc77881cbff73b9ea962e9bd49f/) | https://www.gnu.org/software/coreutils/ |
| coreutils-sha512sum | 9.11-r0 | GPL-3.0-or-later | [coreutils](https://gitlab.alpinelinux.org/alpine/aports/-/tree/8e261cdab4fd1bc77881cbff73b9ea962e9bd49f/) | https://www.gnu.org/software/coreutils/ |
| diffutils | 3.12-r0 | GPL-3.0-or-later | [diffutils](https://gitlab.alpinelinux.org/alpine/aports/-/tree/75d3777e6a0e17aa6789dc7aa54cfc59ed9c1924/) | https://www.gnu.org/software/diffutils/ |
| doas | 6.8.2-r8 | ISC | [doas](https://gitlab.alpinelinux.org/alpine/aports/-/tree/3a55d7eb7b4b1e865bb0742590c2090e16f25fb9/) | https://github.com/Duncaen/OpenDoas |
| doas-sudo-shim | 0.2.0-r0 | ISC | [doas-sudo-shim](https://gitlab.alpinelinux.org/alpine/aports/-/tree/7d542baf1918b3245e8b7283ea2559064136eba8/) | https://github.com/jirutka/doas-sudo-shim |
| findutils | 4.10.0-r1 | GPL-3.0-or-later | [findutils](https://gitlab.alpinelinux.org/alpine/aports/-/tree/1a4e2ce6309586205b7e4c500c7ae287be39ea31/) | https://www.gnu.org/software/findutils/ |
| gdbm | 1.26-r0 | GPL-3.0-or-later | [gdbm](https://gitlab.alpinelinux.org/alpine/aports/-/tree/1ea03990396db618edfcc8a9a0bc6b72662bac8f/) | https://www.gnu.org/software/gdbm/ |
| git | 2.54.1-r0 | GPL-2.0-only | [git](https://gitlab.alpinelinux.org/alpine/aports/-/tree/e1bb2d7fd69b2bbed321077da3085b8195abef69/) | https://www.git-scm.com/ |
| git-init-template | 2.54.1-r0 | GPL-2.0-only | [git](https://gitlab.alpinelinux.org/alpine/aports/-/tree/e1bb2d7fd69b2bbed321077da3085b8195abef69/) | https://www.git-scm.com/ |
| grep | 3.12-r0 | GPL-3.0-or-later | [grep](https://gitlab.alpinelinux.org/alpine/aports/-/tree/4cbb86a7e5760f0f92903377ef35da450df3e1e6/) | https://www.gnu.org/software/grep/grep.html |
| jq | 1.8.2-r0 | MIT | [jq](https://gitlab.alpinelinux.org/alpine/aports/-/tree/2437351bfa2aecb328f0b859f4a4987476ae31c9/) | https://jqlang.github.io/jq/ |
| less | 702-r0 | GPL-3.0-or-later OR BSD-2-Clause | [less](https://gitlab.alpinelinux.org/alpine/aports/-/tree/58c8a1ed3dcfa0680c6ad25e2edd6512bcb0ff93/) | https://www.greenwoodsoftware.com/less/ |
| libapk | 3.0.9-r0 | GPL-2.0-only | [apk-tools](https://gitlab.alpinelinux.org/alpine/aports/-/tree/13685e8f2cf1c103cbba2fb9efcfcf19f4918df0/) | https://gitlab.alpinelinux.org/alpine/apk-tools |
| libattr | 2.5.2-r2 | LGPL-2.1-or-later | [attr](https://gitlab.alpinelinux.org/alpine/aports/-/tree/40760f1909b662e8b9065217452a1782bad3dab1/) | https://savannah.nongnu.org/projects/attr |
| libbz2 | 1.0.8-r6 | bzip2-1.0.6 | [bzip2](https://gitlab.alpinelinux.org/alpine/aports/-/tree/33283848034c9885d984c8e8697c645c57324938/) | https://sourceware.org/bzip2/ |
| libcrypto3 | 3.5.9-r0 | Apache-2.0 | [openssl](https://gitlab.alpinelinux.org/alpine/aports/-/tree/29b9ec24b1b5b39aeef51fa2a044210e2ec5258e/) | https://www.openssl.org/ |
| libcurl | 8.23.0-r0 | curl | [curl](https://gitlab.alpinelinux.org/alpine/aports/-/tree/c65a7b3f6d6bc4b3c0a8a6fff759d8fd05a167ce/) | https://curl.se/ |
| libevent | 2.1.13-r0 | BSD-3-Clause | [libevent](https://gitlab.alpinelinux.org/alpine/aports/-/tree/7c5a7049c5779d87b9b4fa1c7d416056f7e30298/) | https://libevent.org/ |
| libexpat | 2.11.0-r0 | MIT | [expat](https://gitlab.alpinelinux.org/alpine/aports/-/tree/e3335f476c69ffe92817447e265ce2f18323e4ae/) | https://libexpat.github.io/ |
| libffi | 3.8.3-r0 | MIT | [libffi](https://gitlab.alpinelinux.org/alpine/aports/-/tree/45a0d26f95d0df04a333893536665219275ad52f/) | https://sourceware.org/libffi/ |
| libgcc | 15.2.0-r5 | GPL-2.0-or-later AND LGPL-2.1-or-later | [gcc](https://gitlab.alpinelinux.org/alpine/aports/-/tree/423a8ad043d07f2c7546c8ec3e2b0384cda360ae/) | https://gcc.gnu.org |
| libidn2 | 2.3.8-r0 | GPL-2.0-or-later OR LGPL-3.0-or-later | [libidn2](https://gitlab.alpinelinux.org/alpine/aports/-/tree/8240e09aa2fdd8f9979b2016be082273965aff0c/) | https://www.gnu.org/software/libidn#libidn2 |
| libncursesw | 6.6_p20260516-r0 | X11 | [ncurses](https://gitlab.alpinelinux.org/alpine/aports/-/tree/2cee8a7328d061418336ad327b512d96bcd7bc5e/) | https://invisible-island.net/ncurses/ |
| libpanelw | 6.6_p20260516-r0 | X11 | [ncurses](https://gitlab.alpinelinux.org/alpine/aports/-/tree/2cee8a7328d061418336ad327b512d96bcd7bc5e/) | https://invisible-island.net/ncurses/ |
| libpsl | 0.21.5-r3 | MIT | [libpsl](https://gitlab.alpinelinux.org/alpine/aports/-/tree/6bd45b53fb316dc01bda59f5feaf1e127eb64f22/) | https://rockdaboot.github.io/libpsl |
| libssl3 | 3.5.9-r0 | Apache-2.0 | [openssl](https://gitlab.alpinelinux.org/alpine/aports/-/tree/29b9ec24b1b5b39aeef51fa2a044210e2ec5258e/) | https://www.openssl.org/ |
| libstdc++ | 15.2.0-r5 | GPL-2.0-or-later AND LGPL-2.1-or-later | [gcc](https://gitlab.alpinelinux.org/alpine/aports/-/tree/423a8ad043d07f2c7546c8ec3e2b0384cda360ae/) | https://gcc.gnu.org |
| libunistring | 1.4.2-r0 | GPL-2.0-or-later OR LGPL-3.0-or-later | [libunistring](https://gitlab.alpinelinux.org/alpine/aports/-/tree/30d9f19340385b2cd16eaf1cc6a9a8b30c4afe1c/) | https://www.gnu.org/software/libunistring/ |
| make | 4.4.1-r4 | GPL-3.0-or-later | [make](https://gitlab.alpinelinux.org/alpine/aports/-/tree/9368161bd37f74fb11747ba79197f8480aaca7dc/) | https://www.gnu.org/software/make |
| mpdecimal | 4.0.1-r0 | BSD-2-Clause | [mpdecimal](https://gitlab.alpinelinux.org/alpine/aports/-/tree/c0519b85456e9b838e3142e1d233aab0b433b476/) | https://www.bytereef.org/mpdecimal/index.html |
| musl | 1.2.6-r3 | MIT | [musl](https://gitlab.alpinelinux.org/alpine/aports/-/tree/8f79d39391b46d6dbf1800fb68b8212a21d5ee2e/) | https://musl.libc.org/ |
| musl-utils | 1.2.6-r3 | MIT AND BSD-2-Clause AND GPL-2.0-or-later | [musl](https://gitlab.alpinelinux.org/alpine/aports/-/tree/8f79d39391b46d6dbf1800fb68b8212a21d5ee2e/) | https://musl.libc.org/ |
| nano | 9.4-r0 | GPL-3.0-or-later | [nano](https://gitlab.alpinelinux.org/alpine/aports/-/tree/9298583f446ee710d523c24b0092d23e19dc39d2/) | https://www.nano-editor.org/ |
| ncurses-terminfo-base | 6.6_p20260516-r0 | X11 | [ncurses](https://gitlab.alpinelinux.org/alpine/aports/-/tree/2cee8a7328d061418336ad327b512d96bcd7bc5e/) | https://invisible-island.net/ncurses/ |
| nghttp2-libs | 1.70.0-r0 | MIT | [nghttp2](https://gitlab.alpinelinux.org/alpine/aports/-/tree/d5a34efc88bbe8d18737fda28125071c4aef8517/) | https://nghttp2.org |
| oniguruma | 6.9.10-r0 | BSD-2-Clause | [oniguruma](https://gitlab.alpinelinux.org/alpine/aports/-/tree/31082e89063dfb6b02af0b38c46af803a118137a/) | https://github.com/kkos/oniguruma |
| pcre2 | 10.49-r0 | BSD-3-Clause | [pcre2](https://gitlab.alpinelinux.org/alpine/aports/-/tree/3d497cbb3217749c4fb85f90f3b6f7908b0c1f95/) | https://pcre.org/ |
| pixman | 0.46.4-r0 | MIT | [pixman](https://gitlab.alpinelinux.org/alpine/aports/-/tree/9337ac809a431f004386ea3e279e3d55f770e7d3/) | https://gitlab.freedesktop.org/pixman |
| pyc | 3.14.11-r0 | PSF-2.0 | [python3](https://gitlab.alpinelinux.org/alpine/aports/-/tree/a236c40e8ae87b0ec49acbff9ea31bca56d76add/) | https://www.python.org/ |
| python3 | 3.14.11-r0 | PSF-2.0 | [python3](https://gitlab.alpinelinux.org/alpine/aports/-/tree/a236c40e8ae87b0ec49acbff9ea31bca56d76add/) | https://www.python.org/ |
| python3-ndbm | 3.14.11-r0 | PSF-2.0 | [python3-extra](https://gitlab.alpinelinux.org/alpine/aports/-/tree/e9a07d28ba515294bfd373ea418218f2553f19d7/) | https://www.python.org/ |
| python3-pyc | 3.14.11-r0 | PSF-2.0 | [python3](https://gitlab.alpinelinux.org/alpine/aports/-/tree/a236c40e8ae87b0ec49acbff9ea31bca56d76add/) | https://www.python.org/ |
| python3-pycache-pyc0 | 3.14.11-r0 | PSF-2.0 | [python3](https://gitlab.alpinelinux.org/alpine/aports/-/tree/a236c40e8ae87b0ec49acbff9ea31bca56d76add/) | https://www.python.org/ |
| readline | 8.3.3-r1 | GPL-3.0-or-later | [readline](https://gitlab.alpinelinux.org/alpine/aports/-/tree/a854c03acdac188901fb012f7acbee70a36e8041/) | https://tiswww.cwru.edu/php/chet/readline/rltop.html |
| scanelf | 1.3.9-r1 | GPL-2.0-only | [pax-utils](https://gitlab.alpinelinux.org/alpine/aports/-/tree/c61801eeacb3ffcd9c2025b09e402153bb93fb39/) | https://wiki.gentoo.org/wiki/Hardened/PaX_Utilities |
| sed | 4.9-r2 | GPL-3.0-or-later | [sed](https://gitlab.alpinelinux.org/alpine/aports/-/tree/84a227baf001b6e0208e3352b294e4d7a40e93de/) | https://www.gnu.org/software/sed |
| skalibs-libs | 2.15.0.0-r0 | ISC | [skalibs](https://gitlab.alpinelinux.org/alpine/aports/-/tree/f148233038fa9b35932a7996df29f110b32c2160/) | https://skarnet.org/software/skalibs/ |
| sqlite | 3.54.1-r1 | blessing | [sqlite](https://gitlab.alpinelinux.org/alpine/aports/-/tree/89bcb58d7a77890bb005e6d62cb20731fa2c0c02/) | https://www.sqlite.org/ |
| sqlite-libs | 3.54.1-r1 | blessing | [sqlite](https://gitlab.alpinelinux.org/alpine/aports/-/tree/89bcb58d7a77890bb005e6d62cb20731fa2c0c02/) | https://www.sqlite.org/ |
| ssl_client | 1.37.0-r31 | GPL-2.0-only | [busybox](https://gitlab.alpinelinux.org/alpine/aports/-/tree/c3ef5d10e6ef6528852c51f0564963e2f8c1be19/) | https://busybox.net/ |
| tmux | 3.7c-r0 | ISC | [tmux](https://gitlab.alpinelinux.org/alpine/aports/-/tree/837717d6f763da6b2a19d37888ea455dbcb83062/) | https://tmux.github.io |
| tree | 2.3.2-r0 | GPL-2.0-or-later | [tree](https://gitlab.alpinelinux.org/alpine/aports/-/tree/429bf8299b274b32b6bb940fd5b1ba171e32872a/) | https://oldmanprogrammer.net/source.php?dir=projects/tree |
| utmps-libs | 0.1.3.3-r0 | ISC | [utmps](https://gitlab.alpinelinux.org/alpine/aports/-/tree/900a4ecef77ae677eab8243b99f2c40cbf8ea35b/) | https://skarnet.org/software/utmps/ |
| vim | 9.2.1547-r0 | Vim | [vim](https://gitlab.alpinelinux.org/alpine/aports/-/tree/a3fbbdd53ac399519b3c069e16c72bfeec1e4fb4/) | https://www.vim.org/ |
| vim-common | 9.2.1547-r0 | Vim | [vim](https://gitlab.alpinelinux.org/alpine/aports/-/tree/a3fbbdd53ac399519b3c069e16c72bfeec1e4fb4/) | https://www.vim.org/ |
| xxd | 9.2.1547-r0 | Vim | [vim](https://gitlab.alpinelinux.org/alpine/aports/-/tree/a3fbbdd53ac399519b3c069e16c72bfeec1e4fb4/) | https://www.vim.org/ |
| xz-libs | 5.8.5-r0 | GPL-2.0-or-later AND 0BSD AND Public-Domain AND LGPL-2.1-or-later | [xz](https://gitlab.alpinelinux.org/alpine/aports/-/tree/5504df8c8b316d71b6c1aa4eae2d6f9665326536/) | https://tukaani.org/xz/ |
| zlib | 1.3.2-r1 | Zlib | [zlib](https://gitlab.alpinelinux.org/alpine/aports/-/tree/0afa2da0e8c8051c6f8f64a7a388e5a259904245/) | https://zlib.net/ |
| zstd-libs | 1.6.0-r1 | BSD-3-Clause OR GPL-2.0-or-later | [zstd](https://gitlab.alpinelinux.org/alpine/aports/-/tree/8875de0237da8c118a74218f07ab60adf722e419/) | https://facebook.github.io/zstd/ |
