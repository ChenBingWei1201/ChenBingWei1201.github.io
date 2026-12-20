import {
  BrowserRouter as Router,
  Routes,
  Route,
  Navigate,
} from "react-router-dom";
import PersonalInfo from "./components/personalInfo";
import Education from "./components/education";
import Experiences from "./components/experiences";
import Skills from "./components/skills";
import Footer from "./components/footer";
import PropTypes from "prop-types";

import { personalInfo } from "./data/personal_info";
import { education } from "./data/education";
import { skills } from "./data/skills";
import {
  projects,
  competitions,
  academics,
  extracurriculars,
  internships,
} from "./data/experiences/index";

const titles = {
  "/en": {
    education: "Education",
    internships: "Internships",
    competitions: "Competitions",
    projects: "Projects",
    extracurriculars: "Extracurriculars",
    academics: "Academics",
    skills: "Technical Skills",
  },
  "/zh": {
    education: "教育程度",
    internships: "實習經歷",
    competitions: "比賽經歷",
    projects: "專案",
    extracurriculars: "擔任過",
    academics: "學術研究",
    skills: "使用之技術",
  },
};

const experienceSections = {
  internships,
  competitions,
  projects,
  extracurriculars,
  academics,
};

function Page({ route }) {
  const t = titles[route];
  return (
    <>
      <PersonalInfo data={personalInfo(route)} />
      <Education title={t.education} data={education(route)} />
      {Object.entries(experienceSections).map(([key, getData]) => (
        <Experiences key={key} title={t[key]} data={getData(route)} />
      ))}
      <Skills title={t.skills} data={skills} />
    </>
  );
}

Page.propTypes = {
  route: PropTypes.oneOf(Object.keys(titles)).isRequired,
};

function App() {
  return (
    <div className="h-full flex flex-col items-center justify-center">
      <Router>
        <Routes>
          <Route path="/" element={<Navigate replace to="/en" />} />
          {Object.keys(titles).map((route) => (
            <Route key={route} path={route} element={<Page route={route} />} />
          ))}
          <Route
            path="*"
            element={
              <div className="flex flex-col items-center justify-center">
                <h1 className="font-bold text-4xl text-red-500">
                  404 Not Found
                </h1>
              </div>
            }
          />
        </Routes>
      </Router>
      <Footer />
    </div>
  );
}

export default App;
