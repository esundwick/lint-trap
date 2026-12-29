// The invented group and everything it posted. Nobody here is real.
// Reactions are "emoji count"; one letter per word is written as "HONK".
import * as a from './art.mjs';

export const CHANNEL = 'lint-trap';
export const NOW = '2026-12-14 08:00:04';
export const TILES = '#3f7fc4 #e2694c #7cc254 #c9728f'.split(' ');
const P = { teal: '#2f8f83', rust: '#c4573a', plum: '#7d4b8f', sky: '#3f7fc4', moss: '#5b8a3c', rose: '#c9527a', slate: '#55606e', gold: '#c98a1b' };
const at = (when, by, r, pic, more = {}) => ({ at: when, by, r, pic, ...more });

export const posts = [
  // ---- December 7 to 13 ----
  at('12-10 19:42', 'marguerite', 'wheeze 4, honk 3, HONK, bread 1', a.gooseAtDoor),
  at('12-08 21:15', 'big carl', 'wheeze 6, dead-of-this 3', a.chat('Aunt Pam', 'm what’s the wifi password', 't it’s on the fridge', 'm it just says “eggs milk bread”', 't yes. all one word'), { say: 'it worked' }),
  at('12-12 23:58', 'dj tupperware', 'trash-hands 7, wheeze 1', a.raccoonAtBins, { text: 'rent is due on the 1st', say: 'he did fix the sink though' }),
  at('12-09 12:20', 'horsefax', 'wheeze 7', a.pie('What my cat wants at 4 am', [['food', 3, '#e2694c'], ['water', 2, '#6fb7e8'], ['for me to know that it’s 4 am', 95, '#ffd34d']])),
  at('12-11 22:31', 'oswin', 'moon-side-eye 5, wheeze 2', a.twoMoons, { say: 'every single time' }),
  at('12-07 13:04', 'marguerite', 'wheeze 4, ghost-yes 2', a.post('Dolores', 'dolores.exe', P.plum, 'the haunted house next door got bought by a ghost who is flipping it. he’s putting in grey vinyl flooring. we are losing our culture'), { say: 'open concept, no doors to slam' }),
  at('12-13 11:47', 'tamsin', 'knife-crab 6', a.crabRecipe),
  at('12-08 09:12', 'big carl', 'wheeze 5, wizard-says-no 1', a.thread(['tapedeck', P.sky, 'in the olden days if you wanted to hear a song again you had to go and find the guy'], ['mossy-ledger', P.moss, 'and sometimes the guy had died'], ['tapedeck', P.sky, 'the original “this content is no longer available”'])),
  at('12-10 08:33', 'nils', 'egg-panic 3, wheeze 2', a.popup('Printer', 'The printer is fine. The printer has read your document and has chosen not to.', 'Apologize', 'Print anyway (it will remember)'), { say: 'nils clicked Print anyway' }),
  at('12-12 15:26', 'beans', 'wheeze 4, burnt-toast 1', a.review(1, 'Folding ladder, 6 ft', 'Did not solve it', 'Works as described. Climbed all the way up and my problems were still there, just lower.')),
  at('12-11 10:05', 'horsefax', 'frog-approves 5', a.frogPoster, { text: 'new poster for the office' }),
  at('12-09 18:44', 'dj tupperware', 'wheeze 3, wizard-says-no 2', a.venn(['wizards'], ['guys', 'who own', 'a boat'], ['long beard', 'strange hat', 'commands the wind', 'speaks in riddles', 'last paid tax', 'before the storm']), { say: 'two people here own boats' }),
  at('12-13 20:10', 'marguerite', 'wheeze 4, dead-of-this 1', a.chat('Kevin (2B)', 't hey are you still bringing the salad', 'm define salad', 't a salad', 'm define bringing', 't kevin', 'm define kevin')),
  at('12-07 22:50', 'oswin', 'burnt-toast 3, wheeze 1', a.notes('To whoever I parked in front of', 'That was the best parallel park I have ever done and nobody saw it.', 'I left the car there for two hours so people could look.', 'I’m not sorry. I’m available for questions.'), { say: 'oswin has never said where' }),
  at('12-10 14:18', 'big carl', 'honk 3, frog-approves 1', a.sign('DUCKS CROSSING', 'They will not be taking questions.', { pic: a.ducks }), { say: 'those are geese' }),
  at('12-08 16:39', 'big carl', 'wheeze 4', a.post('gus', 'gusinthegutter', P.rust, 'therapist: and what do we do when we feel overwhelmed\n\nme: make a spreadsheet\n\ntherapist: no\n\nme: add a tab to the existing spreadsheet', { dark: true })),
  at('12-12 09:02', 'tamsin', 'soup-time 4', a.grid('SOUP ALIGNMENT CHART', [['lawful good', 'tomato', '#ffd9c9'], ['neutral good', 'chicken noodle', '#ffeeb8'], ['chaotic good', 'whatever’s left', '#d6efc2'], ['lawful neutral', 'broth', '#e6e6ea'], ['true neutral', 'hot water', '#dfeef7'], ['chaotic neutral', 'cereal', '#f5dff0'], ['lawful evil', 'gazpacho', '#f4b8a8'], ['neutral evil', 'hot tub', '#a9cfe4'], ['chaotic evil', 'the ocean', '#8fa3c9']]), { say: 'the cereal thing is not settled' }),
  at('12-11 17:21', 'marguerite', 'wheeze 2, moon-side-eye 1, dead-of-this 1', a.receipt('CORNER COFFEE', [['1 coffee', '4.50'], ['1 pastry', '5.25'], ['1 pastry I actually wanted', '5.25'], ['saying “you too” to “enjoy your food”', '0.00'], ['thinking about it', '9 yrs']], '15.00', 'THANK YOU\nYOU TOO')),
  at('12-13 09:30', 'dj tupperware', 'egg-panic 3, bread 1', null, { text: 'update: the loaf has risen. it is bigger than the bowl. i have closed the kitchen door' }),
  at('12-09 07:55', 'kevin from 2b', 'wheeze 2, burnt-toast 1', a.line('How sure I am while building a shelf', [[2, 62, 'opened the box', false, 4, 'start'], [24, 84], [44, 96, 'step 3', true], [58, 34, 'step 4 was step 2', false, -14, 'end'], [76, 12], [96, 78, 'it stands up', true, -20]]), { text: 'it does lean' }),
  at('12-12 13:13', 'oswin', 'pigeon-boss 2, eyes 1', a.museumChair),
  at('12-07 19:28', 'marguerite', 'wheeze 3', a.post('Iris', 'iris_adjacent', P.rose, 'archaeologists in 3,000 years finding my drawer of soy sauce packets: whoever this was, they were clearly a king')),
  at('12-10 22:07', 'nils', 'honk 2, saluting_face 1', null, { text: 'they lost. to BIRDS', links: ['https://en.wikipedia.org/wiki/Emu_War'] }),
  at('12-08 18:02', 'horsefax', 'ghost-yes 2, wheeze 1', null, { text: 'my smoke alarm has been chirping every 40 seconds since october and at this point i’d miss him' }),
  at('12-11 12:48', 'horsefax', 'wheeze 1, worm 1', a.post('Len', 'len_of_the_bog', P.moss, 'sorry i can’t come in today. i looked at one (1) map of the ocean floor')),
  at('12-09 16:11', 'beans', 'eyes 1', null, { text: 'does anyone have a truck. no reason' }),
  at('12-12 16:40', 'beans', 'eyes 1', null, { text: 'ok what about two trucks' }),
  at('12-10 11:26', 'big carl', 'soup-time 1', null, { text: 'sorry, wrong channel. but since you’re all here, does this soup smell normal' }),

  // ---- November 30 to December 6 ----
  at('12-03 20:16', 'oswin', 'ghost-yes 6, wheeze 2', a.hauntedListing, { say: 'it sold in two days' }),
  at('12-05 07:41', 'marguerite', 'wheeze 6', a.chat('Dad', 'm running 5 min late!', 't no rush, we’re at the gate', 'm what gate', 't at the airport', 'm what airport')),
  at('12-01 23:20', 'dj tupperware', 'moon-side-eye 3, wheeze 1', a.review(5, 'Blackout curtains, 2 pack', 'I don’t know what day it is', 'I have never been happier. Is the bakery still there')),
  at('12-04 15:52', 'big carl', 'wheeze 3, dead-of-this 2', a.bars('Things I said I’d “just eyeball”', [['flour', 3, 'fine'], ['the shelf', 5, 'it’s a ramp now'], ['this parking space', 9, 'we live here now']], '#e2694c')),
  at('12-02 10:30', 'nils', 'wheeze 3, frog-approves 1', a.notes('Things to do today', '[x] make list', '[x] lose list', '[x] make second list', '[ ] find first list, compare', '[ ] everything else')),
  at('12-06 18:09', 'tamsin', 'honk 2, eyes 2', null, { text: 'the new neighbour owns a trampoline and a saxophone. i’m keeping an eye on this' }),
  at('11-30 21:35', 'horsefax', 'wheeze 3', a.post('Wendell', 'wendellwhy', P.gold, 'invented a new yoga pose where you look for the remote')),

  // ---- November 23 to 29 ----
  at('11-24 08:17', 'horsefax', 'pigeon-boss 6, saluting_face 2', a.pigeonCommute, { say: 'seen again Tuesday, same tie' }),
  at('11-26 16:22', 'marguerite', 'wheeze 5, dead-of-this 1', a.chat('Family (do not mute)', 't who has the cranberry sauce', 'm me', 't homemade or canned?', 'm it’s still shaped like the can, if that’s what you’re asking')),
  at('11-27 13:45', 'big carl', 'wheeze 4, worm 1', a.thread(['pennywhistler', P.rust, 'why is it called a gravy boat if it has never once left the harbor'], ['notyourcaptain', P.slate, 'the table is the harbor'], ['pennywhistler', P.rust, 'then who’s the captain'], ['notyourcaptain', P.slate, 'whoever spills'])),
  at('11-26 11:03', 'tamsin', 'wheeze 1, BOAT', null, { text: 'my aunt asked what i do for work again and this time i just said “boats.” we’ll see how that goes' }),
  at('11-28 19:50', 'beans', 'egg-panic 4', a.pie('What’s left in the fridge', [['turkey', 15, '#c98a4b'], ['stuffing', 10, '#e5c07b'], ['one container nobody will identify', 75, '#7d8f69']]), { say: 'still there' }),
  at('11-25 12:37', 'dj tupperware', 'wheeze 3, frog-approves 1', a.sign('NO LIFEGUARD', 'There has never been a lifeguard.\nWho told you about the lifeguard.', { bg: '#fff', ink: '#b3261e', back: '#a8d3e6' })),
  at('11-27 09:14', 'nils', 'wheeze 3', a.post('Fern', 'fernfromaccounts', P.teal, 'been at my parents’ house for eleven minutes and i have already fixed a printer')),

  // ---- November 16 to 22 ----
  at('11-18 20:44', 'tamsin', 'loaf 7, bread 1', a.twoLoaves),
  at('11-20 17:30', 'marguerite', 'wheeze 4, egg-panic 3', a.chat('Roommate', 'm did you feed the fish', 't yes', 'm what did you feed it', 't why', 'm it’s bigger'), { say: 'it’s still getting bigger' }),
  at('11-17 08:58', 'oswin', 'burnt-toast 3, dead-of-this 2', a.popup('Unsaved changes', 'You have changed since you were last opened. Do you want to keep this version?', 'Save', 'Go back to who you were')),
  at('11-21 22:12', 'horsefax', 'wheeze 4', a.post('Bartholomew B.', 'barthbutonline', P.plum, 'medieval people had like 40 songs and every single one was about a guy named john dying near a river', { dark: true })),
  at('11-19 14:27', 'nils', 'trash-hands 3', a.line('My opinion of camping', [[2, 70, 'arrived', false, 4, 'start'], [22, 84, 'fire', true], [46, 40, 'night', false, -10, 'end'], [62, 18, 'raccoon', false], [96, 92, 'telling people about it', true, 14, 'end']], '#2f8f83')),
  at('11-22 07:36', 'beans', 'wizard-says-no 3, wheeze 1', null, { text: 'i’ve started saying “just as the prophecy foretold” when the bus is late and people are giving me SO much room' }),
  at('11-16 18:55', 'kevin from 2b', 'wheeze 2', a.review(3, 'Memory foam pillow', 'It remembers', 'Comfortable. Brought up something I said in 2014.')),

  // ---- November 9 to 15 ----
  at('11-13 15:15', 'nils', 'snail-party 5, wheeze 2', a.snailRace, { say: 'nils had money on 7' }),
  at('11-10 21:04', 'beans', 'wheeze 5, ghost-yes 1', a.review(2, 'Fog machine', 'Can’t find it', 'Turned it on once. Have not seen it since. If you are reading this and you are in my living room, please say something.')),
  at('11-14 23:41', 'dj tupperware', 'trash-hands 3, dead-of-this 2', null, { text: 'quick poll. if a voice in the crawlspace says “finally,” is that a landlord thing or a tenant thing' , say: 'the poll was a tie' }),
  at('11-11 12:09', 'big carl', 'moon-side-eye 4', a.thread(['orbitwatcher', P.slate, 'what if the moon is just the back of the sun'], ['lena-in-the-lab', P.teal, 'it isn’t'], ['orbitwatcher', P.slate, 'have you ever seen both at the same time'], ['lena-in-the-lab', P.teal, 'yes. on several occasions'])),
  at('11-12 10:47', 'marguerite', 'wheeze 4', a.venn(['babies'], ['kings'], ['little robe', 'carried everywhere', 'cries at dinner', 'nobody can', 'say no', 'to him'])),
  at('11-15 20:20', 'oswin', 'worm 2, wheeze 1', a.chat('Tomás', 't at the party, where are you', 'm by the plant', 't which plant', 'm the plant is leaving. it was a guy')),
  at('11-09 09:33', 'tamsin', 'burnt-toast 3', a.post('Rosalind', 'rosalind.wav', P.rose, 'that’s not a junk drawer. that’s a drawer that has been through a lot')),

  // ---- November 2 to 8 ----
  at('11-05 18:26', 'tamsin', 'saluting_face 4, wheeze 3', a.lighthouseProfile, { say: 'it’s not the height, it’s the shouting' }),
  at('11-07 22:39', 'marguerite', 'wheeze 5', a.chat('Bea', 't how was the date', 'm he brought a laminated map', 't of what', 'm the evening'), { say: 'they’re still together' }),
  at('11-03 19:12', 'horsefax', 'ghost-yes 4', a.post('Margot', 'margotfromupstairs', P.sky, 'me and the ghost in my apartment made a chore wheel and he is somehow already behind')),
  at('11-03 08:08', 'big carl', 'loaf 2, ballot_box_with_ballot 2', null, { text: 'voted. got the sticker. put the sticker on the dog. the dog is now insufferable about local zoning' }),
  at('11-06 13:58', 'dj tupperware', 'wheeze 2, burnt-toast 1', a.notes('Band names', 'Regional Manager', 'The Damp', 'Kevin & the Understanding', 'Soft Recall', 'The Beatles (taken??)'), { say: 'The Damp has a show in March' }),
  at('11-04 16:45', 'beans', 'frog-approves 3', a.sign('CAUTION\nWET FLOOR', 'It’s the lake.', { back: '#8fc1d9' })),
  at('11-08 21:51', 'nils', 'wheeze 2', a.bars('Last night', [['picking a movie', 130, '2 h 10 min'], ['watching the movie', 11, '11 min']], '#7d4b8f')),
];
