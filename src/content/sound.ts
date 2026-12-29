import { IS_LIVE } from "../lib/i18n";

/** A recording that repeats from `start` for `length` seconds. Each file has a
 *  quarter second or more of the repeat on both sides, so the join is not heard. */
export type Chant = { src: string; start: number; length: number };

/** "Ram Naam Jaap 11000 Times", uploaded by "tanmayprasad-sahu"; owner and licence not known:
 *  https://audio.com/tanmayprasad-sahu/audio/ra-ma-na-ma-ja-pa-11000-b-ra-shri-ram-naam-jaap-11000-times-ram-ram-chanting-sha-ra-ra-ma-na-ma
 *  Set to true only once the owner's permission for website use is held in writing;
 *  until then the public (SITE_LIVE=1) build plays the CC0 recording instead. */
const JAAP_PERMISSION_CONFIRMED = false;
const jaap: Chant = { src: "/sound/ram-jaap.m4a", start: 0.25, length: 28.5 };

/** Evening chanting at Ramdwara Shahpura, recorded by Raamdharmaj, CC0:
 *  https://commons.wikimedia.org/wiki/File:Ramdwara_ed_f.ogg */
const ramDhun: Chant = { src: "/sound/ram-dhun.m4a", start: 0.25, length: 45.20404 };

export const chant = JAAP_PERMISSION_CONFIRMED || !IS_LIVE ? jaap : ramDhun;
