/**
 * Photos from Google Maps, fetched once on 2026-12-07 through the Places API
 * (Text Search + Place Photo) and picked by hand: storefronts
 * with the sign first, then the inside. Food and product shots were left out.
 *
 * Google's terms: each photo is shown with its author's name linked to their
 * Maps profile, and is hotlinked from Google, not copied into this project.
 * The terms also say photo links must not be kept long-term; these links can
 * stop working, and a card whose photos all fail falls back to the name sign.
 * The compliant long-term setup is a server route that asks the Places API
 * live with your own key (see README).
 */
import type { CafePhoto } from "@/lib/types";

export const SHOW_GOOGLE_PHOTOS = true;

const g = (src: string, author: string, href: string, key: string): CafePhoto => ({ src, credit: author, href, permission: "google", key });

export const GOOGLE_PHOTOS: Record<string, CafePhoto[]> = {
  "ahb-elk": [
    g("https://lh3.googleusercontent.com/grass-cs/AABkmLeTj9UF3H8hmyluhOQUb6YZgzC0PQGMXBQc2usR8ml1_m3XanKX2-Cg3mQriG0HwqrNaLjZeCVWnMNQiBCHS1m0yh6fm9k4Bpwx1PZTYZLv4lOUh5FdtQttaEDoum6UUr6SbkV6=w1200", "Toomy Hamed", "https://maps.google.com/maps/contrib/102300087650485095411", "ahb-elk-3"),
    g("https://lh3.googleusercontent.com/grass-cs/AABkmLdrtTY__jBWdw-gzafXsCFC-LLaW4IKBeGdbXMt27qlejayuhnv9KMtuyTPHTXUa97Ci-Aq4L_u1aQto7NeE2pnfWM2YUF445GAndncG43ila4UGDUbvR6BJ6ZoXGXXS0GviG4=w1200", "ٌRahaf *", "https://maps.google.com/maps/contrib/103421656201937996909", "ahb-elk-2"),
    g("https://lh3.googleusercontent.com/grass-cs/AABkmLc-QfuCmv3jMD47i-2nWx-tloZr9UPz4RrrXgKUj4oXNFYUjzhPFVDJsgbqN4fm4_hDsZ2QgHUzuDTXI-vNZsHNI1JZG4O8ujuMPEyXELV2hpUQUJG5jE5Szv23TmmQ0nF0hSk=w1200", "fayez albargi", "https://maps.google.com/maps/contrib/115475972461473897687", "ahb-elk-4"),
  ],
  "mak-barns": [
    g("https://lh3.googleusercontent.com/grass-cs/AABkmLcw9elXprpLLJdKUIb1xXETNc6fOUn83QT7q8WtM2rxobP7eTdtJAbDaQtkh1x07tSIPnuJ8cRfwldkhhOxJOLkMUcJ1bY1rXctZ9JHrJ1VaTFlxCe1ud8tnbGWt4G4nRx1BDtQysU-mXs=w1200", "majdi aldadi", "https://maps.google.com/maps/contrib/110726729231948763253", "mak-barns-4"),
    g("https://lh3.googleusercontent.com/grass-cs/AABkmLcs-wbMZpyflvGsNORZr2j_35hhxRXb8a1Uxz1rf15XAYyxdIZ_ItN1dwSscme58PXIO50s1HQXuXEObQ-uYIQW5ixGrs6MMnND_KCKPUplFuX0dcpkQuiZi0oKUxAcgZ1-j2rY=w1200", "Barn's | بارنز", "https://maps.google.com/maps/contrib/103987982380955021224", "mak-barns-2"),
  ],
  "med-soul": [
    g("https://lh3.googleusercontent.com/grass-cs/AABkmLd-wCuaqF9a2fWVfVZaTNeps8Xp6RQijkOxjMP7xTYhZFabC8w7vWG-46tTNZp2k3MZGKGb6gOgaWBLN-soxEDlZuDkw-ZDZ-D5ZVQRpyFELMRYRhvfAIsv4TEubbmyhUbkJ5gs=w1200", "سول قهوة مختصه - Soul specialty Coffee", "https://maps.google.com/maps/contrib/106253386725791603524", "med-soul-0"),
    g("https://lh3.googleusercontent.com/grass-cs/AABkmLcdCbFpjR6VOnLzSPNAf3ts25x-5wPwDjDkUN-y1EQEq_0hD4VJ4c4thhkLSrUWaGMx4D26JJGpHuWq9KSGdObAT_Ap4u3N3ZI07jxKq55-fIepMz2ur7-JTq4Hi8Ix-Lodm1SNLg=w1200", "سول قهوة مختصه - Soul specialty Coffee", "https://maps.google.com/maps/contrib/106253386725791603524", "med-soul-1"),
  ],
  "jaz-plant": [
    g("https://lh3.googleusercontent.com/grass-cs/AABkmLcYU_oc-T-vDHV1QqQuFl9A-xEndgkX6jC8uEUP1G_FBYpaWGdvmJjdOeQj7nIlHCqI_1-JqtmOtr80jmc3uADB-ZiVkgzIIDc0MiDuEOA6x5tjh8kIhN-D63at3nhv_jJTVfunMg=w1200", "D. Yso", "https://maps.google.com/maps/contrib/105919593337141609658", "jaz-plant-0"),
    g("https://lh3.googleusercontent.com/grass-cs/AABkmLekOWm3njjVsBC-PbPU1AaeUegR8hhMnmuYr32L21ScN-MLJJTo7KquLvwCHUMX-WbB8OXRawZEvd4kftG2pNU1kVNhkEhtYLyW023mhadc5pb7ro0QVcOSvlquNWpMT3rHDUKb=w1200", "Saleh Altaher", "https://maps.google.com/maps/contrib/117627742876561832779", "jaz-plant-3"),
    g("https://lh3.googleusercontent.com/grass-cs/AABkmLcOQxjx0lI7X8kgFM6diflUPRerAHdi70jbIU7c0vAlnzLGfQtIX-XUIzvvF_0wAwLJleE9j_VUU1SjClYhCWJjBT1S9kLLbnphTjFDEngPjbJw3jnPZbNAWKWyFeixi5NqhFzN=w1200", "منار محمد", "https://maps.google.com/maps/contrib/110227789835707930077", "jaz-plant-2"),
  ],
  "ahb-blackdrop": [
    g("https://lh3.googleusercontent.com/grass-cs/AABkmLd30UDWA7X4nGYQEHfoF792x8eNCyxayNuaCVzq1FbhduMqIHW5jnVlh7KWRBlRy07BLQ57Ne4QaK2i1Cs7teS9Y7lBqBMEharCNwExKHG_o0eHjhrnRiSNueJJ5pgncFUrFRM=w1200", "القطرة السوداء | Black Drop", "https://maps.google.com/maps/contrib/106068869439401643069", "ahb-blackdrop-0"),
  ],
  "ahb-nawat": [
    g("https://lh3.googleusercontent.com/grass-cs/AABkmLfzWpCdWEYgEquLuErADy2tOPtwVvdsfSyATotnqR_8LINTouqqeJnarQjc2qq3LcxUVYt8n8uXOOK7vsvR2T8pacg6kPhY_hf-5OV06zwk5iUajrcH9RmuTo_TMBsQd17Jwjxq=w1200", "نواة للقهوة المختصة", "https://maps.google.com/maps/contrib/107786290382331788244", "ahb-nawat-0"),
  ],
  "ahb-once": [
    g("https://lh3.googleusercontent.com/grass-cs/AABkmLcLqtfwcjJgBCNYZLCOPg26UOvK6N2Ze8W5a_HWt8XklUjhZiVtVuAYvJfsj9M8urMbTUZdLhwAqS34icschaProcEigunbDgEw2RNDKgcgKCN3F5ByqvOMKPw5uW4--JnN02_y=w1200", "ONCE speciality coffee وانّس", "https://maps.google.com/maps/contrib/112154945287462566058", "ahb-once-0"),
  ],
  "dmm-8oz": [
    g("https://lh3.googleusercontent.com/grass-cs/AABkmLekOjpgOojIVApo6-Baco_RQQEcOCDE7EtH6kbfUXuLEraK2IcV4Bk9MBvhkU5OX3Py0sXyGkFYWPEw0vR59nUa-sw9zR0aAnIWgaLiMnjdlD5fSu-5nsuzg--OOptbaaWf1xI=w1200", "طارق العمري", "https://maps.google.com/maps/contrib/116455219135203997653", "dmm-8oz-0"),
  ],
  "dmm-dopeamine": [
    g("https://lh3.googleusercontent.com/grass-cs/AABkmLduJr9R-InIcT5IH9vv8RqF6NF1p4ChIQ54ZpgQ-FcgMF_AcrsmS8sA1szSAuzgb2xzWu5CgNKdHVXOmtS0otRhLXhwWHqYn0ifySokaBsFdzKo6IU3HjaUTZVvmdxeSdvdwrJ0N-urD3s=w1200", "دوبامين", "https://maps.google.com/maps/contrib/113309698322984505434", "dmm-dopeamine-0"),
    g("https://lh3.googleusercontent.com/grass-cs/AABkmLfotcQJJspKhca-q6aphOPkFzTWI-5e90cxnEsaIxIsuWRTsCH9X0n5mF9SkwzWALulKU9Q59tMyG_4qYUmER5R4kWot0suT4g3T8a-FzBA7tm7eM5Mkz5U4ut7YjZhC_9IcrEBmpVwE2AB=w1200", "دوبامين", "https://maps.google.com/maps/contrib/113309698322984505434", "dmm-dopeamine-1"),
  ],
  "dmm-piccolo": [
    g("https://lh3.googleusercontent.com/grass-cs/AABkmLc2uWcpXq5bn5DBokrbyfvyUIhcpbPdIRoF72etSUhpLIC-x-1S8kgzFiSzuXe3IkE8BjjYx06ukaMAanzGsu5Ec3rX_2gVr2X8T98_tEP8dOEFFWvrq-fNZLfzjSkFbWT3eH8t=w1200", "Abdullah Filemban", "https://maps.google.com/maps/contrib/112626852710265389455", "dmm-piccolo-0"),
    g("https://lh3.googleusercontent.com/grass-cs/AABkmLdKJJYVN0WM1twfo70CDaSj_nKeAeGl5k7SnON-qrYzg2QnIbkJ4p2RASjotm9CEqEFzOBp7CuDmdQrG6WChThNx-WKvLbpitSgpfAMyoFpyDBkPsZeiv-S_42lA0QEJjQ3KlXJ2euG4sG8=w1200", "Ahmed Choan", "https://maps.google.com/maps/contrib/102907687462688827898", "dmm-piccolo-1"),
  ],
  "dmm-wacafe": [
    g("https://lh3.googleusercontent.com/grass-cs/AABkmLfhGZ-IwxyPGyb0w30mARPxTYfNilG04UTtlhmXIs-fiKDzf_B9Ya5LXeKKab3-6vsFIgKwXw8JMVtq0LhUIf5Kt6q35wctDKz4lhX_DbCR1NxvzImcrXJAe5tB6Yawn7ksq0x1=w1200", "Ahmad Ali", "https://maps.google.com/maps/contrib/109865554873863270821", "dmm-wacafe-0"),
  ],
  "jaz-cove": [
    g("https://lh3.googleusercontent.com/grass-cs/AABkmLdGXBq42bjzLH3WZlMP25iClHIW_gWjdlG5hyWHeFpO3-qIlMsmfitZ-0p_h66fFy8bWMObUgwqTlEtnn44-Nl-WGEr5ox_RZvcFhuHiOrZ2fQ3vEkOymrRrG0Tfw45w2mQavPx=w1200", "Mosab 0008", "https://maps.google.com/maps/contrib/118109850225419143266", "jaz-cove-0"),
  ],
  "jed-blackpotion": [
    g("https://lh3.googleusercontent.com/grass-cs/AABkmLdW1z8QJY8__bEPT-sI2Hx8llkOfP_Oq0dtusrefPA-6hbXQ_dE9Cn1XuAjJ-9SRYtu4gUV90B57tjfh4b0_pVQi-fHq9oA7_xxmOTqPvglCJF77O981BATfgZWpmDhszl7ppuW=w1200", "الجرعة السوداء", "https://maps.google.com/maps/contrib/101064209928935257829", "jed-blackpotion-0"),
  ],
  "jed-brew92": [
    g("https://lh3.googleusercontent.com/grass-cs/AABkmLeyInCW6S1ZkynqoQ7KTVagSo8cFbH39gs_I9jZfT_s_SF7Amg_RZcVrKW3ygdx1Y9MJupM155A51WQoaNCF5NmfKpb-bYsjVxI2rqIu52ST90XO8mNEejT9_Yy1mVL--KllX0=w1200", "Moo", "https://maps.google.com/maps/contrib/115593061703447112297", "jed-brew92-0"),
  ],
  "jed-caffeinelab": [
    g("https://lh3.googleusercontent.com/grass-cs/AABkmLcrht_L6isxLwB9P1OSgRwD0AtBp_jRoAt2yNxcm5PidR7u8oEQRbm7lj8BbIB5v_OwY6fShRdhItlEJkmH-GL5jxLxND7OrtW4cFwE_BLNjS9ZCwlCbUghzQGIMaeNeALdRAkyIm0abA3I=w1200", "Caffeine Lab", "https://maps.google.com/maps/contrib/110916294621329062827", "jed-caffeinelab-0"),
  ],
  "jed-camelstep": [
    g("https://lh3.googleusercontent.com/grass-cs/AABkmLeJHPPC3amLV2LH9MQTC3HS8XnQ3TEY7BrnfMkY9mPhdeX7SDLJtzqirpDaIF37_6EBelXiwBAGmm-ZEW76Q-mLdzKsVmLhqtBeIBGGlEpHKxLxwoLozk8Yx7YmyxfV_w0714U=w1200", "Camel Step", "https://maps.google.com/maps/contrib/117485759876351855379", "jed-camelstep-0"),
  ],
  "jed-sculpture": [
    g("https://lh3.googleusercontent.com/grass-cs/AABkmLeWbApnMPPt_HMBonR5qYfj1N6CtnIX2ox1V82bEfdiSwok7_KD1ULa_Glin6mOkCKW86qWmQcBkL4sAb29B101XSabl_2KmtBsgmHDb3JQNG9qQb2BBqd0zhBNpXcNONghjrY7hg=w1200", "Ahmed Saeed", "https://maps.google.com/maps/contrib/109661456230667423562", "jed-sculpture-1"),
    g("https://lh3.googleusercontent.com/grass-cs/AABkmLdXh3Gp9s1Q4XFv9ZO9D0sUugAiUp7XikRJeaNY2fBSHeuOiMzBu_eS3Xn3GmmgDpcAmpWLi47E7ALbtAJnS8m0Gd_FVFZN2CMftkDKmP0ZkXAYNUZzJ-nPxaR1VZO7hc7MQxMr=w1200", "Lody Ali", "https://maps.google.com/maps/contrib/108635056034281966464", "jed-sculpture-0"),
  ],
  "khb-camelstep": [
    g("https://lh3.googleusercontent.com/grass-cs/AABkmLdK2Gy2zmBzHvIos-JVEbQVT_WlOl7JvCOwJ8O5RIR-ZKa3Ix2SgDyb8KV-48hO1qWv2P2xbuI6Eol7Zh0oWK5kFTRbmuQlzk1yveiB2JSmF2PhTJ2CO7EG1HNH4ifQkammYBglsg=w1200", "Camel Step", "https://maps.google.com/maps/contrib/110810226293994211566", "khb-camelstep-0"),
  ],
  "khb-olden": [
    g("https://lh3.googleusercontent.com/grass-cs/AABkmLc313NTfZJLxlYoaQRTGsronPCKAuvyMHh2vmhg-UdKSKHbPe81jOAG8Fa9e7NYqMk9CeO2QU7NEi3siOxEbSpdQOVoFlU_Vrm2N6AyNh0b2xqUZkh6n7eYQ7-e7UYW-HkgHhOlr9n9W4Dy=w1200", "Eissa Al Remeithi", "https://maps.google.com/maps/contrib/111467204959601642289", "khb-olden-0"),
  ],
  "khb-specialtybean": [
    g("https://lh3.googleusercontent.com/grass-cs/AABkmLdfuiro5VU-TWKoKjg6UI4wmdHd0jkbRyI-nAQWPjgQ5REj9C6ckr81IzTa8RtFv-JwZCKBAHgAMes8T8yEndR69gFOcda3P_151yaB899v5G6lgphhdjHR7r1a-BwxuWI-AaSp=w1200", "Specialty Bean Roastery | محمصة سبيشلتي بين", "https://maps.google.com/maps/contrib/108229260397091660309", "khb-specialtybean-0"),
  ],
  "mak-brew92": [
    g("https://lh3.googleusercontent.com/grass-cs/AABkmLcQIcZ6taZGlrFuP6oveBU3Kie0yDttHBzAMdIpvCsXp8w5TSMp1klELfALfMQqmfXLVeg-1k_lNMs5l1yAR4tm2IHdkooQco20XXumbUElj79JeuNPwVEhvAojhxccP0mUCkcID7IvfzB8=w1200", "Hashim Algarni", "https://maps.google.com/maps/contrib/109451275774933952168", "mak-brew92-0"),
    g("https://lh3.googleusercontent.com/grass-cs/AABkmLcBbr9oOyinerHdpZsbE64Cu8_jy70BIt4qkkPXS28zx_5znC9jOqy0nH7QcgiF6ot-jrVOPd8wZjA9dSBSD5305GzuzIqaF_8-B0iOcJ39PaazkqwakONdX6A-AEnmJc-SfmJ208XsznA=w1200", "W", "https://maps.google.com/maps/contrib/108873123474058245031", "mak-brew92-1"),
  ],
  "mak-coffeelanguage": [
    g("https://lh3.googleusercontent.com/grass-cs/AABkmLclCBkXcn3ChbqcxSfVnkxeuB5lLRMsZ8x_P97QWOR7Rx8j7PBVm4YIujaaT1zqNlxX1vTNIvXyf9d142rrrJqWJwdpcFInjeuc0EF5PTpFloXamEa5jn-_XGU3wFe_RxiAry8wFg=w1200", "لغة القهوة المختصة", "https://maps.google.com/maps/contrib/102111386427731601907", "mak-coffeelanguage-0"),
  ],
  "mak-meltin": [
    g("https://lh3.googleusercontent.com/grass-cs/AABkmLdEn7vzYm8GO4ET1IDYGfYFY9Y-9BfcwMYVLJ3Y3lDM1sQ2cEvwtC180-F3e6ExmVPJQxwg46S3RE5Y8houINgGZE9C7hEsGY-d5I6-jr4A_gE3Wv35JilZDExoaBGYbNbJoJsL=w1200", "مِلتن Meltin Caf'e I", "https://maps.google.com/maps/contrib/108063483722974616164", "mak-meltin-0"),
  ],
  "mak-neuron": [
    g("https://lh3.googleusercontent.com/grass-cs/AABkmLfHhG26BUTqMHqvT8K8tqu0iX7W2j3NfOFnTq67ekAaRYifruIOOkOeop1yG_grUv8Va5I4rmOjHJYPnhrKQRoMhLPa3tRKq4Z742Rbi1B-lC_-rzTREPYATqYDf4khQ099tFneGA=w1200", "نيورون Neuron", "https://maps.google.com/maps/contrib/111404136609885163035", "mak-neuron-0"),
  ],
  "med-drops": [
    g("https://lh3.googleusercontent.com/grass-cs/AABkmLczRi8-ztnAlu5IzpVu5KemxPMuvg0jfNm5jIhXY7Zs3MAv6P6tBUvxBx4Gz-JHNj-YOH1xxSUQ4wBkB7iEO1Lozv1ax1cY-JIq3hky86rvLnMKgptg8otUDlkF-5SimTcxfrEg=w1200", "سلطان الحربي", "https://maps.google.com/maps/contrib/113060281760963846322", "med-drops-0"),
  ],
  "med-kiffa": [
    g("https://lh3.googleusercontent.com/grass-cs/AABkmLc4FB4c5TDxZtsMHQpR0w1qjY25Z65zqyftPudHIzxsyEXTzUNyVgbtx7naVHJeW-hxx6YqjmVV0RHjXQlgNwotuPMQd749AfgHpSFQwZHk_BkiZjMR2Ie3SO1cNh_Ly1_4_LUIkke2pWMl=w1200", "Ragman Fachrie", "https://maps.google.com/maps/contrib/106758443431806214667", "med-kiffa-0"),
  ],
  "med-rate": [
    g("https://lh3.googleusercontent.com/grass-cs/AABkmLe8UDnHbhNnsAbEua9hudPhIjsS8aOvHuquFUQ2s4cLBHIeqd42N1ewDHi3unuaM_enelqVRVrnwNZYPVn745lmnJGicp8mST_TgsnOsz9bmGpHkL1K8gsd7YnmBfiDik1hqogdbA=w1200", "Abdullah Suliman", "https://maps.google.com/maps/contrib/102832627140832643761", "med-rate-1"),
  ],
  "med-row": [
    g("https://lh3.googleusercontent.com/grass-cs/AABkmLdvoK3QtfrGc4uxOTMEJVjIvlFz4oRQ7L5_q1LH5ObPAxhIa1eQ0rKKBBkpAjz9JhIpaS8yqBhiCAw-yz3SPD5d9fQ0Rxy4i01SvBmaTQkvvXchN9MpF_zFEK9uSOzjjQYCXUVLajOz8ZrJ=w1200", "yrbash -", "https://maps.google.com/maps/contrib/100306621924406689078", "med-row-0"),
  ],
  "ruh-camelstep": [
    g("https://lh3.googleusercontent.com/grass-cs/AABkmLcx8TzOtm_PHHlRa2fHb-XXvARrjmo6twk6183njK4BzDRwPRelXInUrCLi9l5Fcywpn03jIcWjo2SbHIkFUXVTjmzPWiD296VLGmc7rHJIiKapLNMuqBxN6CnhC1bIHgTyG5QM=w1200", "Camel Step", "https://maps.google.com/maps/contrib/107372006979385927565", "ruh-camelstep-0"),
  ],
  "ruh-flame": [
    g("https://lh3.googleusercontent.com/grass-cs/AABkmLeQrY8cgbYiYZ-lP_9sEqUIc57qph3etTuO2OYtfl4nLKKJbdcUSSjUKI9ZBeP5KcuEGzWCjPAX_bldSVZPnF_D1H7KhxEroW-Nr9sf8om9rdyDZ8GK7NThW1K-fJ5mQHyDt61XukNEXcGM=s4800-w1200", "w", "https://maps.google.com/maps/contrib/113005130849859797589", "ruh-flame-4"),
    g("https://lh3.googleusercontent.com/grass-cs/AABkmLcZNwfJiQidmVWtuvlQFL46WVOvfNK7NevI7FiQVRNXK1dPyPAZVw9Vep3HymrNs7qNU1H3gaWBITQ1uDMTPqMjqu9Zm0m7wfe6Di6LNdBY1tpeYsR-h0LVDkVafpD_LQ9suguXuXdcitU=s4800-w1200", "A", "https://maps.google.com/maps/contrib/105357783622898830206", "ruh-flame-7"),
    g("https://lh3.googleusercontent.com/grass-cs/AABkmLdluOxjDNYEtwwCpicMLHRkERE6JhiPmdMyQapvrhXgCif783-CZWeUmaN0_dMFUNEgjWTVAcVcYCsOyZdwylLTlvLwpRdcds26Fca65nlW4OhAoDqKoXHcAV47k2OBFWfPpnLZb2V_Hi8x=s4800-w1200", "Reham Almudarra", "https://maps.google.com/maps/contrib/106662595125759145573", "ruh-flame-3"),
  ],
  "ruh-idmi": [
    g("https://lh3.googleusercontent.com/grass-cs/AABkmLcVRAMHG6409IrXVmGza8ArxfaXiF-HIxVmAL3gWzqO1a4cUfuGTm0Y5GQVWfWA6rbFGZ8lqTIwAkUMNt6hBhawRHtDq_OAlA26afPBxIU5Xwc674LuuM1abinxiba3io76bgRu=w1200", "Nawaf Saleh", "https://maps.google.com/maps/contrib/104405014742613681468", "ruh-idmi-0"),
  ],
  "ruh-some": [
    g("https://lh3.googleusercontent.com/grass-cs/AABkmLe2ENnAGB04SEWoHBzXi_FEAVLsSvboFHioJrNrA0b32xN12qGvm4byMaFS32QUCapfXBZRTbMPmf_E7PlgV1VXGHeMPlSiCEOt0sW8q5Ake2vImW-rtVXrccEyChWIjyTsra7D=w1200", "Nawaf Saleh", "https://maps.google.com/maps/contrib/104405014742613681468", "ruh-some-0"),
  ],
  "ruh-y97": [
    g("https://lh3.googleusercontent.com/grass-cs/AABkmLeHEIQhg5OgO_kdNxEzgv3rNuPL2GFgeBJeFVbMlzReqdesziyZu9Etji5fRXT_JY0sZFE0xbUelz996bzgc1YcdIuuK1npN2vOEn7MhKH63JqZP9R3oduyiOn7RKqwguFJ2OyLJBjELpH_=s4800-w1200", "Moha", "https://maps.google.com/maps/contrib/109328105389021888406", "ruh-y97-6"),
    g("https://lh3.googleusercontent.com/grass-cs/AABkmLdKoAUx0JivkBn0x84K5Txd3vP25WYkxU0cwNEaqo5eLk-dYUV28sapitDSUomMRko89LIn5ChpJ8DvqALmGxk7PfUbu7s9py_rgIKp3_s7qFduJ3kl_d4Y6LFQqFdVZmIiHrM=s4800-w1200", "Ibrahim Nasser", "https://maps.google.com/maps/contrib/113687533526682480580", "ruh-y97-5"),
    g("https://lh3.googleusercontent.com/grass-cs/AABkmLdlE88SPz0nB7UqIh87fgdz9kyDYNcZAO9g_npBvp2y2zaac9-q_-8CRp4q8D7Rc3WwedN7LMc3W8Wc1ig-wqNWtWLA49umfcl-q17F2ZV516meBSBBPgXt9qFTwgWNIxXITfirwSxMLmGF=s4800-w1200", "Fayz", "https://maps.google.com/maps/contrib/117149880046746556404", "ruh-y97-7"),
  ],
  "taf-8oz": [
    g("https://lh3.googleusercontent.com/grass-cs/AABkmLf5OYu7RIMr7dvHCXyXVbs2SlwreJQj1NK9xp4lLycP9mvHD5MAybfkJfPZzbwFL6zbTpKpypwcEsLQU1jzXzhg099BabPxwyaMk1dGwN_Fylg5TqLZx3dUbrhikt3t9DxSc-an-g=w1200", "ايت أوز كوفي", "https://maps.google.com/maps/contrib/116706405905874799477", "taf-8oz-0"),
  ],
  "taf-merlo": [
    g("https://lh3.googleusercontent.com/grass-cs/AABkmLc86AFB8FCWYMtOCCom4VXFzMSMeRyp9-djSqcI1S9fuO3AzWdczizxUMgZOxF8iZIrRUqfjyFHeBWhjhl_1p0jAeMBN2b8UThHkgNyG4XIWc4m1jADi69uc3KTMUGxTRH4ICuXsg=w1200", "MERLO CAFE", "https://maps.google.com/maps/contrib/105939004776439397661", "taf-merlo-0"),
  ],
  "taf-mug": [
    g("https://lh3.googleusercontent.com/grass-cs/AABkmLcIJFRV1JiNFTU1covSXb2bka0WF9zjIiIYUS__Tu-Df0vIGXI0C8Qk2VnVcrH831zPjraCG17Q00kGHcMV48uRcnvgS1DjdrVNlMYf1fBNf9CYrGRHydx4mjPo3w3O3qT9qR3sgQ=w1200", "Mug Coffee and Roastery مقهى ومحمصة مق كافيه", "https://maps.google.com/maps/contrib/105038005220524174618", "taf-mug-0"),
  ],
  "taf-ratio": [
    g("https://lh3.googleusercontent.com/grass-cs/AABkmLeJY8OTRYZP5L6RXrUWbx6uvvpbKo3VeU0uWTTAlj5Irnm6dfgJZA6HtavtYhaKIQ3T0ZVb59IW9JniklrU0Ot6I1Xn3BfNIlufp353A7STBkc4KCs9Q5sosLt5ENdgc6jzPvn1vkJe1A-i=w1200", "Ratio Speciality Coffee | ريشيو للقهوة المختصة", "https://maps.google.com/maps/contrib/100129109410469118084", "taf-ratio-0"),
  ],
  "tuu-8oz": [
    g("https://lh3.googleusercontent.com/grass-cs/AABkmLdRnQS4zL_PtziRQskh927kMfQD8kuKASA_UFSvG3c89fcoaToy_GqkJJ45PQZeLdpqSur5eIjOCl8mhavg8BYtAW_Edfoirphop9KMSAYAsLTJWxSA2t0qBhDg-XTdxFYBrZhn5tn9XkxR=w1200", "ايت اوز 8oz cafe", "https://maps.google.com/maps/contrib/109933964143344066958", "tuu-8oz-0"),
  ],
  "tuu-chemistry": [
    g("https://lh3.googleusercontent.com/grass-cs/AABkmLdz73_V-D3QTLe-0CbR8xOnFIr4kNYdgbYwfyeeeouz4-PeMLkDP05AmgcQAsolIR8OQ58E9oGEzQjR5HjfI5z9Us3HjhKwOTUa1jRXJ7MY3RSyWadRafVFwBuAfChClP4klAmf=w1200", "She Ha", "https://maps.google.com/maps/contrib/103901900218115783203", "tuu-chemistry-0"),
  ],
  "tuu-ratio": [
    g("https://lh3.googleusercontent.com/grass-cs/AABkmLcOZi020iPdDGj6c9C0bMw_Z7RR5MV-lBlwn4gQ_1P_xMpivpbrD4Ma4fOv__g_38qcXrpPtqezwon-ifpyNpf489MSPWfLPddujwHD3xbmUvxhuIqwBaxSkj_oqltmRaeRgs3Bwk83x-P4=w1200", "Hattan A", "https://maps.google.com/maps/contrib/102277498461780100562", "tuu-ratio-0"),
  ],
  "tuu-toud": [
    g("https://lh3.googleusercontent.com/grass-cs/AABkmLeu1hTEj3SSbOkQ8pE2ndkGcquJSTiSeN190eawAbWhNZSLjNc5B1xhF1MY4YG20dE29N6otKM9UBr9uLkyD_wyQRrju4shEafef85kKoMsKaWUj5t_beuVWAOLjYnJRdtZlRR8=w1200", "قهوة طود المختصة | TOUD", "https://maps.google.com/maps/contrib/110705403555137445016", "tuu-toud-0"),
  ],
};
