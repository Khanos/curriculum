<template>
  <div class="resume-shell">
    <div class="resume-toolbar">
      <a class="resume-skip" href="#resume" @click.prevent="focusResume">Skip to résumé</a>
      <div class="resume-toolbar-label">Curriculum vitae</div>
      <button class="resume-print" type="button" @click="printResume">
        Print / Save PDF
      </button>
    </div>

    <main id="resume" class="resume-document" tabindex="-1">
      <header class="resume-hero">
        <div class="resume-identity">
          <p class="resume-location">Bormujos, Andalusia, Spain</p>
          <h1>Epilef Rodriguez</h1>
          <p class="resume-title">Senior Software Engineer</p>
        </div>
        <address class="resume-contact">
          <a href="mailto:epilef.rodriguez@gmail.com">epilef.rodriguez@gmail.com</a>
          <a href="https://www.linkedin.com/in/khanos/">linkedin.com/in/khanos</a>
          <a href="https://github.com/Khanos">github.com/Khanos</a>
          <a href="https://www.epilef.app/">epilef.app</a>
        </address>
      </header>

      <div class="resume-overview">
        <section aria-labelledby="profile">
          <h2 id="profile">Profile</h2>
          <p class="resume-summary">
            I'm a Senior Software Engineer with over a decade of experience building scalable web applications,
            specializing in frontend engineering with solid full-stack experience and a product-oriented mindset.
            At Kenect, I contribute to a SaaS platform serving over 10,000 dealerships across North America,
            taking ownership of complex features and architectural decisions using React and TypeScript.
            Previously, I led frontend delivery across three financial services brands at Achieve and developed a
            Node.js service that reduced marketing data processing time by 30%.
            I combine strong engineering fundamentals with AI-assisted development, multi-agent workflows, context
            engineering, and specification-driven development to solve complex problems, accelerate delivery, and
            build reliable, maintainable software that delivers meaningful business value.
          </p>
        </section>
        <section aria-labelledby="skills">
          <h2 id="skills">Technical skills</h2>
          <dl class="resume-skills">
            <div><dt>Frontend</dt><dd>React, TypeScript, JavaScript, Next.js, Vue.js, Redux</dd></div>
            <div><dt>Backend</dt><dd>Node.js, Express, REST, GraphQL, PostgreSQL, MongoDB</dd></div>
            <div><dt>Delivery</dt><dd>Jest, Playwright, Docker, CI/CD</dd></div>
          </dl>
        </section>
      </div>

      <section class="resume-section" aria-labelledby="experience">
        <h2 id="experience">Professional experience</h2>
        <article class="resume-role resume-current">
          <p class="resume-date">Oct 2024 - Present</p>
          <div class="resume-role-content">
            <h3>Full-Stack Software Engineer</h3>
            <p class="resume-company">Kenect <span>· Contract through Jobsity</span></p>
            <ul>
              <li>Build React and TypeScript frontends for Kenect’s core sales and service applications on a platform used by <a href="https://www.kenect.com/company/about-us">10,000+ dealerships</a> across North America.</li>
              <li>Develop SMS, email, and voice campaign workflows, integrate REST APIs, and contribute to frontend architecture, testing, and performance.</li>
            </ul>
          </div>
        </article>
        <article class="resume-role">
          <p class="resume-date">2024</p>
          <div class="resume-role-content">
            <h3>Tech Lead</h3>
            <p class="resume-company">Achieve</p>
            <ul>
              <li>Led frontend delivery across Achieve, Freedom Debt Relief, and Bills.com, building shared components with Next.js, React, GraphQL, and Contentful.</li>
              <li>Improved engineering workflows and release quality through shared frontend standards and automated testing with Jest.</li>
            </ul>
          </div>
        </article>
        <article class="resume-role">
          <p class="resume-date">2022 - 2023</p>
          <div class="resume-role-content">
            <h3>Software Engineer</h3>
            <p class="resume-company">Mercado Libre</p>
            <p>Refined MercadoShops storefront templates and purchase flows with React and Redux. Used metrics to guide UX improvements and supported testing and production releases.</p>
          </div>
        </article>
        <article class="resume-role">
          <p class="resume-date">2022</p>
          <div class="resume-role-content">
            <h3>Full-Stack Engineer</h3>
            <p class="resume-company">CENORA</p>
            <p>Built content extraction for automated publishing and developed frontend, backend, and data features for the Microsites platform.</p>
          </div>
        </article>
        <article class="resume-role">
          <p class="resume-date">2021 - 2022</p>
          <div class="resume-role-content">
            <h3>Frontend Developer</h3>
            <p class="resume-company">ITPex Studio</p>
            <p>Led frontend development for DerfDice, building responsive Vue.js interfaces and integrating Node.js services for tabletop content generation.</p>
          </div>
        </article>
      </section>

      <div class="resume-continuation">
        <section class="resume-section" aria-labelledby="earlier-experience">
          <h2 id="earlier-experience">Earlier experience</h2>
          <article class="resume-role">
            <p class="resume-date">2020 - 2021</p>
            <div class="resume-role-content">
              <h3>Full-Stack Developer</h3>
              <p class="resume-company">Calvary Robotics <span>· Now part of Invio Automation</span></p>
              <p>Automated internal ordering and operations workflows with ASP.NET, JavaScript, and SQL Server.</p>
            </div>
          </article>
          <article class="resume-role">
            <p class="resume-date">2017 - 2021</p>
            <div class="resume-role-content">
              <h3>Full-Stack Engineer</h3>
              <p class="resume-company">Look At Me Ventures</p>
              <p>Built a Node.js and Express service that aggregated advertising data from multiple channels and reduced processing time by 30%. Developed dashboards for campaign KPIs.</p>
            </div>
          </article>
          <article class="resume-role">
            <p class="resume-date">2016</p>
            <div class="resume-role-content">
              <h3>Full-Stack Engineer</h3>
              <p class="resume-company">MediaTrax</p>
              <p>Implemented Google Ads OAuth and integrated LDAP-based identity management with Okta for marketing analytics tools.</p>
            </div>
          </article>
          <article class="resume-role">
            <p class="resume-date">2016</p>
            <div class="resume-role-content">
              <h3>Frontend &amp; Full-Stack Development</h3>
              <p class="resume-company">MobyDev and ZuliaTec</p>
              <p>Contributed to Angular and Django applications and a React subscription storefront at MobyDev. Built an e-learning prototype at ZuliaTec.</p>
            </div>
          </article>
          <article class="resume-role">
            <p class="resume-date">2012 - 2016</p>
            <div class="resume-role-content">
              <h3>Software Engineering, Analysis &amp; Architecture</h3>
              <p class="resume-company">Guardián del Alba <span>· PDVSA Industrial</span></p>
              <p>Built a Python and PostgreSQL calculation engine for reliability forecasts and Monte Carlo simulations. Contributed to requirements analysis, architecture, and release planning.</p>
            </div>
          </article>
          <article class="resume-role">
            <p class="resume-date">2008 - 2012</p>
            <div class="resume-role-content">
              <h3>Early development &amp; technical support</h3>
              <p>Software engineering at IPAS Estadal (2012), an IT internship at CNE Regional (2011), and technical support at Universidad de los Andes (2008).</p>
            </div>
          </article>
        </section>

        <div class="resume-credentials">
          <section aria-labelledby="education">
            <h2 id="education">Education</h2>
            <ul class="resume-credential-list">
              <li><strong>Information Technology Engineering</strong><span>UPTM, Mérida · 2016</span></li>
              <li><strong>Computer Science Technician</strong><span>Instituto Tecnológico Dr. Cristóbal Mendoza · 2012</span></li>
            </ul>
          </section>
          <section aria-labelledby="certifications">
            <h2 id="certifications">Selected certifications</h2>
            <ul class="resume-credential-list">
              <li>
                <a href="https://www.freecodecamp.org/certification/khanos/back-end-development-and-apis">Back End Development and APIs</a>
                <span>freeCodeCamp · 2019</span>
              </li>
              <li>
                <a href="https://www.freecodecamp.org/certification/khanos/javascript-algorithms-and-data-structures">JavaScript Algorithms and Data Structures</a>
                <span>freeCodeCamp · 2019</span>
              </li>
            </ul>
          </section>
          <section aria-labelledby="languages">
            <h2 id="languages">Languages</h2>
            <ul class="resume-credential-list resume-languages">
              <li><strong>Spanish</strong><span>Native</span></li>
              <li><strong>English</strong><span>Limited working proficiency</span></li>
            </ul>
          </section>
        </div>
      </div>
    </main>
  </div>
</template>

<script setup>
function focusResume() {
  document.getElementById('resume').focus();
}

function printResume() {
  window.print();
}
</script>

<style src="./resume.css"></style>
