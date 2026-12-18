import { PrismaClient } from "@prisma/client";
import bcrypt from "bcryptjs";

const db = new PrismaClient();

async function main() {
  console.log("Seeding Binco database...");

  // --- Admin user ---
  const passwordHash = await bcrypt.hash("Admin123!", 10);
  await db.adminUser.upsert({
    where: { email: "admin@binco.com" },
    update: {},
    create: {
      name: "Binco Admin",
      email: "admin@binco.com",
      passwordHash,
      role: "admin",
    },
  });
  console.log("  ✓ Admin user (admin@binco.com / Admin123!)");

  // --- Site settings ---
  const settings: Record<string, string> = {
    site_name: "Binco",
    site_tagline: "Family-owned beverage distribution delivering trusted brands across Ethiopia for over 20 years.",
    contact_address: "Bole Road, Addis Ababa",
    contact_phone: "+251 11 000 0000",
    contact_email: "info@binco.example",
    contact_map_embed: "https://www.google.com/maps?q=Bole+Road+Addis+Ababa&output=embed",
    social_linkedin: "https://www.linkedin.com/company/binco",
    social_facebook: "https://www.facebook.com/binco",
    social_instagram: "https://www.instagram.com/binco",
    footer_copyright: "© 2026 Binco Beverage Distribution. All rights reserved.",
  };
  for (const [key, value] of Object.entries(settings)) {
    await db.siteSetting.upsert({ where: { key }, update: { value }, create: { key, value } });
  }
  console.log("  ✓ Site settings");

  // --- Hero slides ---
  await db.heroSlide.deleteMany();
  await db.heroSlide.createMany({
    data: [
      {
        order: 1,
        numberLabel: "01",
        title: "Brands You Love",
        description: "Delivering Ethiopia's most trusted beverage brands to every corner of the nation.",
        imageUrl: "https://lh3.googleusercontent.com/aida/ALJJyrCmMwzNvwtNwyaiL_Bblhr1RzJhU5TRHYl0hLIxO1dQii15PQiU2RM-bjRuiorKHMUzB-Ff6AX8kwdwzI61j7njwz0V_gWkimVrY8gkryHi01RImE7rSO2MV8Z4UsygFsMusDYrYwRwnpJPyl7ol0OkHiI-zlDUTNo5WpUFsnShSddAlmSVIcsHKz0CjPSLQbclF732Hn8lbIDTRsdPx5BOjxs3rlHKZWymYMSRMSZuYlOS3ss",
        buttonLabel: "Explore our brands",
        buttonHref: "/brands",
      },
      {
        order: 2,
        numberLabel: "02",
        title: "People Who Care",
        description: "A family-owned team of 850+ professionals committed to reliable service every day.",
        imageUrl: "https://lh3.googleusercontent.com/aida/ALJJyrCuDy2sF3Y8Z_T1QNv8Bob6H6C8ZQmGQOAWWNWokR-XxTEpHrxVpaV1-Tr3L48Io6uEBQkx_7i1KTKN8E_r54P3lyhQlAlx-_dd7Gl-S6Keg6w0etwX98tIxNvyYBBg-YBKi1jQlV_SmTTxZCmPHlqGsZIyZNPKz34FX-eqI_AMwvqqk0NA8CiisYofYEoIcUbCgSlrIRCBal0ZyibF6J2LyJTmdZrEfHxDyLPYl1TkITfKX4o",
        buttonLabel: "Meet our team",
        buttonHref: "/about/overview#team",
      },
      {
        order: 3,
        numberLabel: "03",
        title: "Extensive Reach",
        description: "14 depots and a fleet built for Ethiopia — reaching 9,500+ customers nationwide.",
        imageUrl: "https://lh3.googleusercontent.com/aida/ALJJyrDKgIeCsoiTLy5ag0P1Kson4bkYzQPxqjSuicF7pHOshNKwE9Nxfqr8wyJuxH0l1onWx1riW7ER0Iv2oY3B0zIEfJ0Yh-qFwlroO5fIwP4kd45bI59E_3sZNeG2S5PoRFftJgaid1WNYV0-uyjRXHxFx-ds7RoGXPU-Ag7pnnxPTGcmwZqfWwLxi_4VUUFeou-p5XibYAJ6sapm-2n5XpLngU735vTSWHjzmc_gJkoa4qnE",
        buttonLabel: "See our network",
        buttonHref: "/about/distributors",
      },
      {
        order: 4,
        numberLabel: "04",
        title: "Read the Latest",
        description: "News, milestones, and stories from across the Binco family and the communities we serve.",
        imageUrl: "https://lh3.googleusercontent.com/aida/ALJJyrAZSDDR_wj4J5_uO5IWHaDHx-IDTKOj4dH0zQLMohky2tnsuB8P1_oRgT98mVONDhbDKLFEAkj3ep8jEXDUQgsFhxDH8q9UhX1kWA-tMUjl7BPs-h-z1fOY7kjrGnotriA_fFKqmMdaMq8tyH3AtF7mdBoZqy7SxrTawJ9bVvtMr5SwATvq8DqOz5kb5SLsc0_Exk-8P1xCfB6BR04uLIYG-kxkNXiLLa-A-psATVHxMQ4",
        buttonLabel: "Visit the newsroom",
        buttonHref: "/news",
      },
    ],
  });
  console.log("  ✓ Hero slides");

  // --- Stats ---
  await db.stat.deleteMany();
  await db.stat.createMany({
    data: [
      { order: 1, value: "20+", label: "Years of experience", section: "home-about" },
      { order: 2, value: "9,500+", label: "Happy customers", section: "home-about" },
      { order: 3, value: "850+", label: "Dedicated employees", section: "home-about" },
      { order: 4, value: "14", label: "Regional depots", section: "home-about" },
    ],
  });
  console.log("  ✓ Stats");

  // --- Brands ---
  await db.brand.deleteMany();
  await db.brand.createMany({
    data: [
      { order: 1, name: "Highland Gold Lager", category: "Lager", imageUrl: "https://lh3.googleusercontent.com/aida/ALJJyrCGiQFD9-A4Lq86fAzS2oNr_bYK3Of2HaC40bJwY5v79BYM7IMomf76YCb7Vvl-ZKhjXrO-MTlU_TLHWug5jNNpS_be5eyEira8vU3l7fO7f1cOopHYL950XJfvrPitHaAOIHjMi65MTrhNt0yIFcboHtztbbp2PBvMcN9BWl1f1L-8pSgXGozHHToHX7sFxKeEIhNSbOBuEaHfb5f5wHmEQDCfJwXD91J7oKrEjcb_cv68Bm0DKAnOFp3Ylg", description: "A crisp, golden lager brewed for everyday moments." },
      { order: 2, name: "Abay Malt", category: "Non-Alcoholic Malt", imageUrl: "https://lh3.googleusercontent.com/aida/ALJJyrCuQKn430RVFDNfnL0kkkjC_K5P5U2uOzpOeeltAClmNXhAFO9Nih4aA4Af7wVhMxbxbm77bffD2V9ryefAJOXVqAjCwFEi51ZoMDCfFM880fALMGLon-m5pVgv3Q9-0ZqANfsdr4czc6WjBMyOG3by0ldbhdDMwQ0hXtIfJtJ6Hg9126NO60AEif_7D0laGaPw03thPMzji0uChpTP1hiGrgppCMXR4QdVC1DDcErFpUoIDgOCMoQC", description: "Rich, nourishing non-alcoholic malt loved across Ethiopia." },
      { order: 3, name: "Sheger Sparkling", category: "Sparkling Soft Drink", imageUrl: "https://lh3.googleusercontent.com/aida/ALJJyrA-QHLavHJIJZavDByFNy3hfFbcagIKJEZyLS34Mp65nl0gcsL10ntuO_ewhDkbJCqNBrUrTLDlRN587fz1EuFeqUrNsez7zF_bDaCsedk2iI-NMhlYYRmgBqxGZS7c7dZbvfNcta60-r-5Z80Yb_PeciaRysnSIRjKreG2B-8_2G09ssw_9idrvWbNBp-rb-r6nYhuioPOFYq-bi1G7ujXsD9qPbyb8U-QWXLf0zDAz4cIDsWuK9Bi9EvlDEJV5D8", description: "Bright, bubbly refreshment in every sip." },
      { order: 4, name: "Entoto Spring Water", category: "Spring Water", imageUrl: "https://lh3.googleusercontent.com/aida/ALJJyrBESSKqqV8gl4x9-1oIrM6EOxurlzed4iwIEBrD1KbfcHI64x5LagdB41SueL1mmgC-AFZlR-CJXLKiPlvp9MtrPJwuEI9CRlJgRLtALgszLsBNdcpfXH1MCsdTC-B7qyFvCJwIn07jIa_e-6P7QX-_L_yBRInaXLS4z8CcDdnn1oB8KlZc3YGnrh4p1F7bmdw3zdjky0QI87stJVX2Q-P4EWejBzWTwp1nG_jWqC1HVo1WAOk44-nyNZ5M", description: "Pure spring water sourced from the highlands." },
      { order: 5, name: "Rift Valley Juice", category: "Fruit Juice", imageUrl: "https://lh3.googleusercontent.com/aida/ALJJyrCtGete8e6Pu8iAFOtf3mtmJVF6nYV2QjAevYV6TzF85F-rtPpNm9V73GwRjyWo-J33ZPsGIljjcLD6FKC2zwBFmSfMejOaEaG7gLnOLrtf3Qc1f0Sz1k1jSqS4__kW0umoHPrlICQfD1bJ7o0mSvW72dPOt4FF-jO6QT7G2SyeQTstZhqrwWM6taIgcAzXNkttV2XbLmXwNQXX-d_flwWloPp43-duOuXj-1Tfp1PMaDATexYACtjYMyAdVbQq_YUV", description: "Naturally fruity, made for sharing." },
      { order: 6, name: "Nile Energy", category: "Energy", imageUrl: "https://lh3.googleusercontent.com/aida/ALJJyrD2egmO17yUIOv3aXUDLXIZrrL4gQG2P4xYqFhJOOwVktELOW3UG34TuV4qovWSRRFYLIWvWo1BVSoTFYxjjzvXye_SpPanZVwdxv8gqBE05PbNw6P-gc9gTKmCJh31VOi4V3tz15V1NYR3u54ybIradegydWo-gH5vCIOp944lchs6SS7x96_iP29cCumOGG32oTgX65qzf8uvxRZHVTeYzeQgK_i0XBeAmOUjIC9Q45f6-GmcoJoKw_I", description: "The boost that keeps you moving." },
      { order: 7, name: "Bedele Special", category: "Lager", imageUrl: "/images/brands/bedele-special.webp", description: "A beloved Ethiopian lager with a smooth, distinctive taste." },
      { order: 8, name: "Harar Beer", category: "Lager", imageUrl: "/images/brands/harar.webp", description: "A classic Ethiopian beer with rich heritage." },
    ],
  });
  console.log("  ✓ Brands");

  // --- Locations ---
  await db.location.deleteMany();
  await db.location.createMany({
    data: [
      { order: 1, name: "Addis Ababa", label: "Central HQ", isHq: true, mapX: 255, mapY: 245 },
      { order: 2, name: "Adama", label: "Oromia Hub", isHq: false, mapX: 295, mapY: 270 },
      { order: 3, name: "Hawassa", label: "New Depot", isHq: false, mapX: 262, mapY: 338 },
      { order: 4, name: "Bahir Dar", label: "Amhara Hub", isHq: false, mapX: 185, mapY: 155 },
      { order: 5, name: "Mekelle", label: "Northern Hub", isHq: false, mapX: 282, mapY: 88 },
      { order: 6, name: "Dire Dawa", label: "Eastern Hub", isHq: false, mapX: 412, mapY: 225 },
    ],
  });
  console.log("  ✓ Locations");

  // --- Team ---
  await db.teamMember.deleteMany();
  await db.teamMember.createMany({
    data: [
      { order: 1, name: "Abebe Tadesse", role: "Chief Executive Officer", bio: "Guiding Binco's family-owned vision and national brewery partnerships for over 20 years.", imageUrl: "https://lh3.googleusercontent.com/aida/ALJJyrBeeBqAOWu9pv7pMXAwlECftQjwevwyAa18dXW-5KrwrnYdICKcL0vpI5eTWJFhcjPsZkt98Y2Qb0PECuSk2A3UeKiz91roA_En88c-mL9wrHg_-55ZjL1T5maIxgwUY_71Pe4x5PmGfS3oAP8WihOXu5oph1Eaf-fTnDN8HDPDIoIqgcUlI08Ilo5MgX95rEqet1K4g3UoD0fylAxi0P5jImpOIU47DW9mrw-LSTUWzS4" },
      { order: 2, name: "Tigist Mekonnen", role: "Chief Operating Officer", bio: "Overseeing 14 regional depots, cold-chain quality, and 9,500+ customer accounts nationwide.", imageUrl: "https://lh3.googleusercontent.com/aida/ALJJyrB8b54fx-HQ_9YHzunfxCNhIWigtQH9f1zMIY9Na-olqUee7Z6OoNIg9zIgCD50NUJpWZDI2bS0bN7XM53x55kyxgjwD2LAkhF9Rfq-yvbcq5xNGklJk0YpEBeujmCozgODd_cnWLrD0M8E-LqyEow4UqBivPyKV2Vw2KtPio-Wfwlp4rrZ0VWj0RBMZwNu_1S9GkdX8VXOIBnWegoGmSiHSLLGNsYVhmii1epXLVwW3xA" },
      { order: 3, name: "Dawit Girma", role: "Head of Fleet & Logistics", bio: "Leading daily route operations and our 850+ drivers and warehouse specialists across Ethiopia.", imageUrl: "https://lh3.googleusercontent.com/aida/ALJJyrDcNRozDTU46W46PAIG0T-JSIW612kWcM6JP4OJYmbR_IKQqJLUbMe_zkq-w3WTH-5vU_HyUHllb28p3_yufsB-tcsMVEAql81ua5qmPu3IN9Tp9fJ7yTmR5RaUoooXhknbF2vO4EkJRDffsifrIcANL4WXYSjXZe_MdgyP5aEpSDXfN3MIuf8awKfeDA7zTGrMSBiX5Q-mXLqKUh4hf9Oft7Pq2Z2rJLaoB3NAwqyJsy8KcRWS3F4" },
    ],
  });
  console.log("  ✓ Team members");

  // --- News ---
  await db.newsPost.deleteMany();
  await db.newsPost.createMany({
    data: [
      {
        slug: "new-depot-opens-in-hawassa",
        title: "New depot opens in Hawassa",
        excerpt: "Expanding cold-chain capacity and faster daily route coverage for businesses across the Sidama region.",
        content: "<p>Binco is proud to announce the opening of our newest regional depot in Hawassa, strengthening our presence in the Sidama region.</p><p>The new facility expands our cold-chain capacity and enables faster daily route coverage for retailers, hotels, and restaurants across southern Ethiopia. With modern storage, a dedicated fleet, and a local team trained to Binco's service standards, the Hawassa depot brings us closer to the customers we serve.</p><p>This investment reflects our commitment to reliable distribution nationwide — ensuring every bottle arrives cold, on time, and in perfect condition.</p>",
        category: "Operations",
        imageUrl: "https://lh3.googleusercontent.com/aida/ALJJyrAZSDDR_wj4J5_uO5IWHaDHx-IDTKOj4dH0zQLMohky2tnsuB8P1_oRgT98mVONDhbDKLFEAkj3ep8jEXDUQgsFhxDH8q9UhX1kWA-tMUjl7BPs-h-z1fOY7kjrGnotriA_fFKqmMdaMq8tyH3AtF7mdBoZqy7SxrTawJ9bVvtMr5SwATvq8DqOz5kb5SLsc0_Exk-8P1xCfB6BR04uLIYG-kxkNXiLLa-A-psATVHxMQ4",
        published: true,
        publishedAt: new Date("2026-03-10"),
      },
      {
        slug: "binco-cares-clean-water-drive",
        title: "Binco Cares clean water drive",
        excerpt: "Partnering with local municipalities to fund solar-powered community water stations along our southern routes.",
        content: "<p>Through Binco Cares, we believe our responsibility extends beyond every delivery route.</p><p>This year we partnered with local municipalities in the Sidama and Oromia regions to fund solar-powered community water stations. These stations provide clean, reliable water access to communities along our southern distribution routes.</p><p>The initiative is part of our long-term commitment to investing in the communities that welcome us every day — because when communities thrive, we all thrive.</p>",
        category: "Binco Cares",
        imageUrl: "https://lh3.googleusercontent.com/aida/ALJJyrDwasvEUNZTxgjCzTyKpIjuTSqpNio13L5QTNnOtSSRUxplwypkdEMY8HT-1ZsYRtzfjYkGojr3OZK-UXaGwmu5wjjUNDyBpWTFyMPCwdJr4xYBvJOnOCtMuBk-4GmjQxbzNcebiln0KBrQyFE4E2lWltza7TAT53K6DYghTl7ZkapaDJ_31_9JkXrR_svTENwb8lUyZaZyR4If-1s7n_3c-d9bFbso_Xm7ouf98LQ4SYJAyXUtPQ",
        published: true,
        publishedAt: new Date("2026-02-22"),
      },
      {
        slug: "binco-adds-200-delivery-jobs",
        title: "Binco adds 200 delivery jobs",
        excerpt: "Growing our driver and warehouse teams across Addis Ababa, Adama, and Dire Dawa to serve new accounts.",
        content: "<p>As demand grows, so does our team. Binco is hiring 200 new delivery drivers and warehouse specialists across Addis Ababa, Adama, and Dire Dawa.</p><p>These roles are part of our expansion to serve new retail and hospitality accounts while maintaining the on-time, cold-chain service our customers rely on.</p><p>At Binco, we invest in our people with training, fair pay, and a culture built on care. Visit our Careers page to apply.</p>",
        category: "Careers",
        imageUrl: "https://lh3.googleusercontent.com/aida/ALJJyrCuDy2sF3Y8Z_T1QNv8Bob6H6C8ZQmGQOAWWNWokR-XxTEpHrxVpaV1-Tr3L48Io6uEBQkx_7i1KTKN8E_r54P3lyhQlAlx-_dd7Gl-S6Keg6w0etwX98tIxNvyYBBg-YBKi1jQlV_SmTTxZCmPHlqGsZIyZNPKz34FX-eqI_AMwvqqk0NA8CiisYofYEoIcUbCgSlrIRCBal0ZyibF6J2LyJTmdZrEfHxDyLPYl1TkITfKX4o",
        published: true,
        publishedAt: new Date("2026-01-15"),
      },
    ],
  });
  console.log("  ✓ News posts");

  // --- Vacancies ---
  await db.vacancy.deleteMany();
  await db.vacancy.createMany({
    data: [
      {
        slug: "delivery-driver-addis-ababa",
        title: "Delivery Driver",
        department: "Logistics",
        location: "Addis Ababa",
        type: "Full-time",
        summary: "Join our fleet team delivering beverages safely and on time across Addis Ababa.",
        description: "We are looking for reliable Delivery Drivers to join our Addis Ababa fleet. You will be responsible for daily route deliveries, vehicle checks, and providing friendly service to our retail and hospitality customers.",
        requirements: "Valid driver's license (Grade 3 or above)\n2+ years driving experience\nKnowledge of Addis Ababa routes\nGood communication skills\nPunctual and dependable",
        published: true,
        publishedAt: new Date("2026-03-01"),
      },
      {
        slug: "warehouse-supervisor-adama",
        title: "Warehouse Supervisor",
        department: "Operations",
        location: "Adama",
        type: "Full-time",
        summary: "Lead warehouse operations at our Adama depot, ensuring cold-chain quality and stock accuracy.",
        description: "Binco is hiring a Warehouse Supervisor for our Adama depot. You will oversee receiving, storage, picking, and dispatch while maintaining cold-chain standards and leading a team of warehouse staff.",
        requirements: "Diploma or degree in Logistics/Supply Chain or related field\n3+ years warehouse experience\nExperience managing teams\nStrong organization and record-keeping skills\nFamiliarity with cold-chain handling is a plus",
        published: true,
        publishedAt: new Date("2026-03-05"),
      },
      {
        slug: "sales-representative-dire-dawa",
        title: "Sales Representative",
        department: "Sales",
        location: "Dire Dawa",
        type: "Full-time",
        summary: "Grow Binco's customer base in Dire Dawa by building strong relationships with retailers and outlets.",
        description: "We are seeking an energetic Sales Representative to manage and grow accounts in Dire Dawa. You will visit customers, take orders, resolve issues, and represent Binco's brands with professionalism.",
        requirements: "Degree in Marketing, Business, or related field\n1-3 years sales experience (FMCG preferred)\nStrong negotiation and relationship skills\nWillingness to travel within the region\nFluent in Amharic; additional local languages a plus",
        published: true,
        publishedAt: new Date("2026-03-12"),
      },
    ],
  });
  console.log("  ✓ Vacancies");

  // --- Email templates ---
  const templates = [
    {
      key: "application_received",
      name: "Application Received (to applicant)",
      subject: "We received your application — {{jobTitle}} at Binco",
      body: `Hi {{name}},\n\nThank you for applying for the {{jobTitle}} position at Binco.\n\nWe have received your application and our team will review it carefully. If your profile matches what we're looking for, we'll be in touch about the next steps.\n\nIn the meantime, feel free to learn more about us at our website.\n\nWarm regards,\nThe Binco Team`,
    },
    {
      key: "applicant_selected",
      name: "Applicant Selected (to applicant)",
      subject: "Good news from Binco — {{jobTitle}}",
      body: `Hi {{name}},\n\nCongratulations! We are pleased to let you know that you have been selected for the next step for the {{jobTitle}} position at Binco.\n\nOur team will contact you shortly with details.\n\nWarm regards,\nThe Binco Team`,
    },
    {
      key: "job_alert",
      name: "New Job Alert (to subscribers)",
      subject: "New opening at Binco: {{jobTitle}}",
      body: `Hi,\n\nA new position has just opened at Binco:\n\n{{jobTitle}}\nLocation: {{location}}\nType: {{type}}\n\n{{summary}}\n\nView the role and apply here: {{jobUrl}}\n\nYou are receiving this because you signed up for Binco job alerts.\nTo unsubscribe, click: {{unsubscribeUrl}}\n\nThe Binco Team`,
    },
    {
      key: "contact_admin",
      name: "New Contact Message (to admin)",
      subject: "New contact message: {{subject}}",
      body: `New contact message from the Binco website:\n\nName: {{name}}\nEmail: {{email}}\nPhone: {{phone}}\nSubject: {{subject}}\n\nMessage:\n{{message}}`,
    },
  ];
  for (const t of templates) {
    await db.emailTemplate.upsert({
      where: { key: t.key },
      update: { name: t.name, subject: t.subject, body: t.body },
      create: t,
    });
  }
  console.log("  ✓ Email templates");

  // --- Page sections (home + inner pages) ---
  await db.sectionCard.deleteMany();
  await db.pageSection.deleteMany();

  const homeAbout = await db.pageSection.create({
    data: {
      page: "home",
      sectionKey: "we-are-binco",
      order: 1,
      title: "We are Binco",
      subtitle: "The Route to Refreshment",
      body: "Family-owned and proudly Ethiopian, Binco connects world-class beverage brands with the communities that love them. For over two decades we've built a distribution network rooted in reliability, care, and local expertise.",
      imageUrl: "https://lh3.googleusercontent.com/aida/ALJJyrDwasvEUNZTxgjCzTyKpIjuTSqpNio13L5QTNnOtSSRUxplwypkdEMY8HT-1ZsYRtzfjYkGojr3OZK-UXaGwmu5wjjUNDyBpWTFyMPCwdJr4xYBvJOnOCtMuBk-4GmjQxbzNcebiln0KBrQyFE4E2lWltza7TAT53K6DYghTl7ZkapaDJ_31_9JkXrR_svTENwb8lUyZaZyR4If-1s7n_3c-d9bFbso_Xm7ouf98LQ4SYJAyXUtPQ",
      ctaLabel: "Learn more about us",
      ctaHref: "/about/overview",
    },
  });

  await db.pageSection.create({
    data: {
      page: "home",
      sectionKey: "binco-cares",
      order: 2,
      title: "Binco Cares",
      subtitle: "Beyond the route",
      body: "Our responsibility extends beyond every delivery route. Through Binco Cares, we invest in clean water access, solar-powered cold storage, and community resilience across Ethiopia.",
      imageUrl: "https://lh3.googleusercontent.com/aida/ALJJyrDwasvEUNZTxgjCzTyKpIjuTSqpNio13L5QTNnOtSSRUxplwypkdEMY8HT-1ZsYRtzfjYkGojr3OZK-UXaGwmu5wjjUNDyBpWTFyMPCwdJr4xYBvJOnOCtMuBk-4GmjQxbzNcebiln0KBrQyFE4E2lWltza7TAT53K6DYghTl7ZkapaDJ_31_9JkXrR_svTENwb8lUyZaZyR4If-1s7n_3c-d9bFbso_Xm7ouf98LQ4SYJAyXUtPQ",
      ctaLabel: "See our impact",
      ctaHref: "/about/binco-cares",
    },
  });

  // About Overview
  const aboutOverview = await db.pageSection.create({
    data: {
      page: "about-overview",
      sectionKey: "overview-hero",
      order: 1,
      title: "Who we are",
      subtitle: "Overview",
      body: "Binco is a family-owned beverage distributor built on trust, care, and a deep commitment to the communities we serve across Ethiopia.",
      imageUrl: "https://lh3.googleusercontent.com/aida/ALJJyrCuDy2sF3Y8Z_T1QNv8Bob6H6C8ZQmGQOAWWNWokR-XxTEpHrxVpaV1-Tr3L48Io6uEBQkx_7i1KTKN8E_r54P3lyhQlAlx-_dd7Gl-S6Keg6w0etwX98tIxNvyYBBg-YBKi1jQlV_SmTTxZCmPHlqGsZIyZNPKz34FX-eqI_AMwvqqk0NA8CiisYofYEoIcUbCgSlrIRCBal0ZyibF6J2LyJTmdZrEfHxDyLPYl1TkITfKX4o",
    },
  });
  await db.sectionCard.createMany({
    data: [
      { sectionId: aboutOverview.id, order: 1, title: "Our Story", subtitle: "Family-owned since day one", body: "What began as a small family operation has grown into one of Ethiopia's most trusted beverage distribution networks — without ever losing the personal care that started it all." },
      { sectionId: aboutOverview.id, order: 2, title: "Our Mission", subtitle: "Delivering refreshment, reliably", body: "We connect leading beverage brands with retailers and communities through a cold-chain network built for consistency, speed, and quality." },
      { sectionId: aboutOverview.id, order: 3, title: "Our Values", subtitle: "Care in every delivery", body: "We believe in doing right by our people, our partners, and our communities. Reliability, respect, and responsibility guide every route we run." },
    ],
  });

  // About What We Do
  const whatWeDo = await db.pageSection.create({
    data: {
      page: "about-what-we-do",
      sectionKey: "what-we-do-hero",
      order: 1,
      title: "What we do",
      subtitle: "Our Services",
      body: "From warehouse to shelf, we handle every step of beverage distribution with care and precision.",
      imageUrl: "https://lh3.googleusercontent.com/aida/ALJJyrCmMwzNvwtNwyaiL_Bblhr1RzJhU5TRHYl0hLIxO1dQii15PQiU2RM-bjRuiorKHMUzB-Ff6AX8kwdwzI61j7njwz0V_gWkimVrY8gkryHi01RImE7rSO2MV8Z4UsygFsMusDYrYwRwnpJPyl7ol0OkHiI-zlDUTNo5WpUFsnShSddAlmSVIcsHKz0CjPSLQbclF732Hn8lbIDTRsdPx5BOjxs3rlHKZWymYMSRMSZuYlOS3ss",
    },
  });
  await db.sectionCard.createMany({
    data: [
      { sectionId: whatWeDo.id, order: 1, title: "Cold-Chain Distribution", subtitle: "Freshness guaranteed", body: "Our temperature-controlled fleet and storage keep every product cold from depot to door, protecting quality across Ethiopia's diverse climates." },
      { sectionId: whatWeDo.id, order: 2, title: "Warehousing & Inventory", subtitle: "Organized for speed", body: "Regional depots positioned near key markets let us stock smarter, pick faster, and deliver on time — every day." },
      { sectionId: whatWeDo.id, order: 3, title: "Retail & On-Premise Delivery", subtitle: "Right where you need us", body: "We serve 9,500+ customers — from neighborhood shops to hotels and restaurants — with dependable routes and friendly service." },
      { sectionId: whatWeDo.id, order: 4, title: "Partner Support", subtitle: "Growing together", body: "We work hand-in-hand with brand partners on visibility, merchandising, and market reach to grow share sustainably." },
    ],
  });

  // Distributors
  const distributors = await db.pageSection.create({
    data: {
      page: "distributors",
      sectionKey: "distributors-hero",
      order: 1,
      title: "Our network",
      subtitle: "Distributors & Reach",
      body: "A national footprint built on local knowledge. Our depots bring trusted brands closer to customers across Ethiopia.",
      imageUrl: "https://lh3.googleusercontent.com/aida/ALJJyrDKgIeCsoiTLy5ag0P1Kson4bkYzQPxqjSuicF7pHOshNKwE9Nxfqr8wyJuxH0l1onWx1riW7ER0Iv2oY3B0zIEfJ0Yh-qFwlroO5fIwP4kd45bI59E_3sZNeG2S5PoRFftJgaid1WNYV0-uyjRXHxFx-ds7RoGXPU-Ag7pnnxPTGcmwZqfWwLxi_4VUUFeou-p5XibYAJ6sapm-2n5XpLngU735vTSWHjzmc_gJkoa4qnE",
    },
  });
  await db.sectionCard.createMany({
    data: [
      { sectionId: distributors.id, order: 1, title: "Regional Depots", subtitle: "14 depots nationwide", body: "Strategically located depots keep our products close to market, reducing lead times and protecting cold-chain integrity." },
      { sectionId: distributors.id, order: 2, title: "Fleet & Routes", subtitle: "Built for Ethiopia", body: "Our growing fleet runs daily routes across cities and regions, reaching urban centers and emerging markets alike." },
      { sectionId: distributors.id, order: 3, title: "Partner With Us", subtitle: "Become a distributor", body: "We're always looking for committed partners. If you want to distribute leading beverage brands in your area, get in touch." , linkLabel: "Contact us", linkUrl: "/contact" },
    ],
  });

  // Binco Cares
  const cares = await db.pageSection.create({
    data: {
      page: "binco-cares",
      sectionKey: "cares-hero",
      order: 1,
      title: "Binco Cares",
      subtitle: "Community Impact",
      body: "Our responsibility extends beyond every delivery route. We invest in the communities that welcome us every day.",
      imageUrl: "https://lh3.googleusercontent.com/aida/ALJJyrDwasvEUNZTxgjCzTyKpIjuTSqpNio13L5QTNnOtSSRUxplwypkdEMY8HT-1ZsYRtzfjYkGojr3OZK-UXaGwmu5wjjUNDyBpWTFyMPCwdJr4xYBvJOnOCtMuBk-4GmjQxbzNcebiln0KBrQyFE4E2lWltza7TAT53K6DYghTl7ZkapaDJ_31_9JkXrR_svTENwb8lUyZaZyR4If-1s7n_3c-d9bFbso_Xm7ouf98LQ4SYJAyXUtPQ",
    },
  });
  await db.sectionCard.createMany({
    data: [
      { sectionId: cares.id, order: 1, title: "Clean Water Access", subtitle: "Solar-powered stations", body: "We fund and build solar-powered community water stations along our routes, bringing clean water closer to families." },
      { sectionId: cares.id, order: 2, title: "Cold Storage for Communities", subtitle: "Reducing waste", body: "We support community cold-storage initiatives that help local businesses preserve goods and reduce spoilage." },
      { sectionId: cares.id, order: 3, title: "Local Jobs & Training", subtitle: "Opportunity on every route", body: "We invest in people — creating jobs, providing training, and building careers for Ethiopians across our network." },
    ],
  });

  // Careers page intro
  const careersIntro = await db.pageSection.create({
    data: {
      page: "careers",
      sectionKey: "careers-hero",
      order: 1,
      title: "Build your career at Binco",
      subtitle: "Careers",
      body: "Join a family-owned team that values care, reliability, and growth. We're always looking for people who want to make a difference.",
      imageUrl: "https://lh3.googleusercontent.com/aida/ALJJyrCuDy2sF3Y8Z_T1QNv8Bob6H6C8ZQmGQOAWWNWokR-XxTEpHrxVpaV1-Tr3L48Io6uEBQkx_7i1KTKN8E_r54P3lyhQlAlx-_dd7Gl-S6Keg6w0etwX98tIxNvyYBBg-YBKi1jQlV_SmTTxZCmPHlqGsZIyZNPKz34FX-eqI_AMwvqqk0NA8CiisYofYEoIcUbCgSlrIRCBal0ZyibF6J2LyJTmdZrEfHxDyLPYl1TkITfKX4o",
    },
  });
  await db.sectionCard.createMany({
    data: [
      { sectionId: careersIntro.id, order: 1, title: "Grow With Us", subtitle: "Learning & development", body: "We invest in training and clear growth paths so every team member can build a lasting career." },
      { sectionId: careersIntro.id, order: 2, title: "A Team That Cares", subtitle: "Family-owned culture", body: "At Binco, you're not a number. We support each other and celebrate wins together." },
      { sectionId: careersIntro.id, order: 3, title: "Make an Impact", subtitle: "Work that matters", body: "Every delivery you help make supports businesses and communities across Ethiopia." },
    ],
  });

  // Contact page intro
  const contactIntro = await db.pageSection.create({
    data: {
      page: "contact",
      sectionKey: "contact-hero",
      order: 1,
      title: "Get in touch",
      subtitle: "Contact Us",
      body: "Have a question, want to partner with us, or need support? Our team is ready to help.",
      imageUrl: "https://lh3.googleusercontent.com/aida/ALJJyrDKgIeCsoiTLy5ag0P1Kson4bkYzQPxqjSuicF7pHOshNKwE9Nxfqr8wyJuxH0l1onWx1riW7ER0Iv2oY3B0zIEfJ0Yh-qFwlroO5fIwP4kd45bI59E_3sZNeG2S5PoRFftJgaid1WNYV0-uyjRXHxFx-ds7RoGXPU-Ag7pnnxPTGcmwZqfWwLxi_4VUUFeou-p5XibYAJ6sapm-2n5XpLngU735vTSWHjzmc_gJkoa4qnE",
    },
  });
  await db.sectionCard.createMany({
    data: [
      { sectionId: contactIntro.id, order: 1, title: "Visit Us", subtitle: "Head Office", body: "Bole Road, Addis Ababa, Ethiopia. Come by and say hello." },
      { sectionId: contactIntro.id, order: 2, title: "Call or Email", subtitle: "We're here to help", body: "Phone: +251 11 000 0000\nEmail: info@binco.example" },
      { sectionId: contactIntro.id, order: 3, title: "Partner With Binco", subtitle: "Distribution & supply", body: "Interested in carrying our brands or partnering on distribution? Send us a message and we'll get back to you." },
    ],
  });

  console.log("  ✓ Page sections & cards");
  console.log("Seeding complete.");
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await db.$disconnect();
  });
