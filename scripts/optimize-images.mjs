import sharp from 'sharp';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const siteRoot = path.resolve(__dirname, '..');
const outRoot = path.join(siteRoot, 'public', 'images');

const P = {
  p6: 'D:/Portofolio/6th_Annual_Student_Conference/images',
  p7: 'D:/Portofolio/7th_Annual_Student_Conference/images',
  courses: 'D:/Portofolio/Courses/Images',
  enigma: 'D:/Portofolio/ITI_Enigma_Project_First_Place_2023',
  greenish: 'D:/Portofolio/student_clubs/Greenish/Images',
  ieee: 'D:/Portofolio/student_clubs/IEEE',
  ms: 'D:/Portofolio/student_clubs/Microsoft/images',
  wgreen: 'D:/Portofolio/work/Greenish/images',
  ischool: 'D:/Portofolio/work/Ischool/images',
  biber: 'C:/Users/Asus/AppData/Local/Temp/opencode/biber',
  gh: 'C:/Users/Asus/AppData/Local/Temp/opencode/github',
  dl: 'C:/Users/Asus/Downloads/files',
};

// [source, destination, width, quality]
const manifest = [
  // Portraits & people
  [`${P.p6}/my_image_as_cover.jpg`, 'portrait/hero.webp', 1400, 84],
  [`${P.p7}/my_image.jpeg`, 'portrait/portrait-suit.webp', 1000, 84],
  [`${P.p6}/image_after_winning_with_college_dean.jpg`, 'portrait/dean-award.webp', 1800, 82],
  [`${P.ieee}/images/Me_Giving_Session_Reveal.jpg`, 'portrait/speaker-ieee.webp', 1400, 84],
  [`${P.p6}/me presenting.jpg`, 'portrait/presenting.webp', 900, 84],
  [`${P.ms}/image_for_me_by_the_panner.jpg`, 'portrait/microsoft-banner.webp', 1400, 84],
  [`${P.p6}/shape for the app.jpg`, 'portrait/biber-app.webp', 900, 84],

  // Biber
  [`${P.biber}/1.jpeg`, 'projects/biber/prototype-1.webp', 1400, 84],
  [`${P.biber}/2.jpeg`, 'projects/biber/prototype-2.webp', 1400, 84],
  [`${P.biber}/3.jpeg`, 'projects/biber/prototype-3.webp', 1400, 84],
  [`${P.biber}/4.jpeg`, 'projects/biber/prototype-4.webp', 1400, 84],
  [`${P.biber}/5.jpeg`, 'projects/biber/prototype-5.webp', 1400, 84],
  [`${P.biber}/6.jpeg`, 'projects/biber/prototype-6.webp', 1400, 84],
  [`${P.biber}/unity_biber_image`, 'projects/biber/unity-sim.webp', 1400, 86],
  [`${P.biber}/hive_mind_training`, 'projects/biber/hive-mind-ui.webp', 1600, 86],

  // 2D Hive-Mind simulation
  [`${P.gh}/04_peak_1630.png`, 'projects/hive/sim-peak.webp', 1714, 88],
  [`${P.gh}/01_start_0603.png`, 'projects/hive/sim-start.webp', 1714, 88],
  [`${P.gh}/03_midday_1200.png`, 'projects/hive/sim-midday.webp', 1714, 88],
  [`${P.gh}/07_training_30day.png`, 'projects/hive/training-30day.webp', 2080, 88],

  // Mouslim restaurant
  [`${P.gh}/rest-01-storefront.jpg`, 'projects/mouslim/storefront.webp', 900, 84],
  [`${P.gh}/rest-03-food-tray.jpg`, 'projects/mouslim/food-tray.webp', 1000, 84],
  [`${P.gh}/rest-02-interior-dining.jpg`, 'projects/mouslim/interior.webp', 1400, 84],
  [`${P.gh}/rest-05-brick-dining.jpg`, 'projects/mouslim/dining.webp', 1000, 84],

  // Mediator
  [`${P.dl}/01-login.png`, 'projects/mediator/login.webp', 1600, 86],
  [`${P.dl}/02-create-patient.png`, 'projects/mediator/create-patient.webp', 1600, 86],
  [`${P.dl}/03-doctor-search.png`, 'projects/mediator/doctor-search.webp', 1600, 86],
  [`${P.dl}/05-disease-lookup.png`, 'projects/mediator/disease-lookup.webp', 1600, 86],
  [`${P.dl}/06-patient-dashboard.png`, 'projects/mediator/patient-dashboard.webp', 1600, 86],

  // Leadership — Greenish & work
  [`${P.greenish}/Group_Image_With_College_Club.jpeg`, 'leadership/greenish-club.webp', 1400, 84],
  [`${P.greenish}/Vice_President_Position_Reveal.jpg`, 'leadership/greenish-vp.webp', 1200, 84],
  [`${P.greenish}/Board_Image_of_Club.jpeg`, 'leadership/greenish-board.webp', 1400, 84],
  [`${P.wgreen}/me_giving_session_with_green_clubs.JPG`, 'leadership/greenish-session.webp', 1800, 82],
  [`${P.wgreen}/Group_Image_with_the_Technical_Team_Of_Green_Clubs.JPG`, 'leadership/greenish-team.webp', 1800, 82],
  [`${P.wgreen}/Group_image_with green_club_project_with_teachers.JPG`, 'leadership/greenish-teachers.webp', 1800, 82],
  [`${P.wgreen}/giving an important part of session.JPG`, 'leadership/greenish-workshop.webp', 1800, 82],
  [`${P.wgreen}/me_working_with_teachers.JPG`, 'leadership/greenish-mentor.webp', 1800, 82],

  // Leadership — IEEE
  [`${P.ieee}/images/group_photo.jpeg`, 'leadership/ieee-group.webp', 2200, 84],
  [`${P.ieee}/images/logistics_golden_member.jpeg`, 'leadership/ieee-golden.webp', 1000, 86],

  // Leadership — Microsoft
  [`${P.ms}/Standing_with_our_golden_members.jpg`, 'leadership/microsoft-golden.webp', 1800, 84],
  [`${P.ms}/thanks_from_the_club_at_season_end.jpg`, 'leadership/microsoft-thanks.webp', 1200, 84],

  // Work — iSchool
  [`${P.ischool}/group_image2.jfif`, 'work/ischool-group-2.webp', 1280, 86],
  [`${P.ischool}/group_image3.jfif`, 'work/ischool-group-3.webp', 1280, 86],
  [`${P.ischool}/gROUP_iMAGE4.jfif`, 'work/ischool-group-4.webp', 1280, 86],
  [`${P.ischool}/title.jfif`, 'work/ischool-title.webp', 1280, 86],

  // Gallery — 6th & 7th conferences
  [`${P.p6}/image_of_book_where_my_paper_published.jpg`, 'gallery/paper-book.webp', 1600, 82],
  [`${P.p6}/image_of_my_absstract_in_book_published.jpg`, 'gallery/paper-abstract.webp', 1800, 82],
  [`${P.p6}/image_with_my_teamate.jpg`, 'gallery/teammate.webp', 1400, 82],
  [`${P.p6}/image_with_other_winners.jpg`, 'gallery/winners-6th.webp', 1800, 82],
  [`${P.p7}/image_of_team_winning_third_place.jpg`, 'gallery/team-3rd.webp', 1600, 84],
  [`${P.p7}/image_of_us_winning_third_place.jpg`, 'gallery/winning-3rd.webp', 1400, 86],
  [`${P.p7}/colleagues_in_competition.jpg`, 'gallery/colleagues-7th.webp', 1800, 82],

  // Certificates (image files)
  [`${P.courses}/50-founder-academy-certificate-belall-omar_ALX_Founder.png`, 'certificates/alx-founder.webp', 1200, 88],
  [`${P.courses}/CS50_ITI.jpg`, 'certificates/cs50-iti.webp', 1280, 86],
  [`${P.courses}/BackEnd_NodeJS.jpg`, 'certificates/backend-nodejs.webp', 900, 86],
  [`${P.courses}/Depi_Buisness_English.jpg`, 'certificates/depi-business-english.webp', 1400, 86],
  [`${P.courses}/Empolyability_Skills.jpg`, 'certificates/employability-skills.webp', 925, 86],
  [`${P.ieee}/Certificates/completion_Belall Walid hossein.jpg`, 'certificates/ieee-completion.webp', 1600, 86],
  [`${P.ieee}/images/logistics_golden_member.jpeg`, 'certificates/ieee-golden.webp', 1000, 86],
  [`${P.p6}/certificate from my college for getting first place.jpg`, 'certificates/first-place-college.webp', 1280, 86],
  [`${P.p7}/Certificate_for_3rd_Psotion.jpg`, 'certificates/third-place-conference.webp', 1400, 86],
];

fs.mkdirSync(outRoot, { recursive: true });
let done = 0;
for (const [src, dest, width, quality] of manifest) {
  if (!fs.existsSync(src)) {
    console.warn(`MISSING: ${src}`);
    continue;
  }
  const outPath = path.join(outRoot, dest);
  fs.mkdirSync(path.dirname(outPath), { recursive: true });
  await sharp(src)
    .rotate()
    .resize({ width, withoutEnlargement: true })
    .webp({ quality, effort: 5 })
    .toFile(outPath);
  done++;
}
console.log(`Optimized ${done}/${manifest.length} images into public/images`);
