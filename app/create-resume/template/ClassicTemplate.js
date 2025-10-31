// "use client";
// import { 
//   FaEnvelope, FaPhone, FaMapMarkerAlt, FaBriefcase, 
//   FaGraduationCap, FaGlobe, FaStar
// } from "react-icons/fa";
// import { 
//   formatMonthYear, 
//   getLocationText, 
//   shouldShowSection 
// } from "../../utils/resumeUtils";
// import PageBreakHandler from "../template/PageBreakHandler";
// import { getPlatformIconObject } from '../../utils/resumeUtils';

// const ClassicTemplate = ({ data, profileImage, currentFont, currentColor }) => {
//   const { 
//     personalInfo, 
//     profileSummary, 
//     projects, 
//     workExperience, 
//     education, 
//     skills, 
//     interests,
//     socialLinks,
//     certificates,
//     publications,
//     awards,
//     achievements,
//     awardsAchievements,
//     languages 
//   } = data;

//   const fontClasses = {
//     inter: 'font-inter',
//     roboto: 'font-roboto', 
//     opensans: 'font-open-sans',
//     lato: 'font-lato',
//     montserrat: 'font-montserrat',
//     poppins: 'font-poppins',
//     playfair: 'font-playfair',
//     georgia: 'font-georgia',
//     times: 'font-times'
//   };

//   const currentFontClass = fontClasses[currentFont] || 'font-inter';

//   return (
    
//     <PageBreakHandler template="classic">

//       <div className={`${currentFontClass}  p-0 m-0 text-gray-800 w-full`}>
        
//         {/* Header - Similar to your screenshot */}
//         <section className="page-section   text-center mb-6">
//           <h1 
//             className="text-4xl font-bold mb-2 uppercase tracking-wide"
//             style={{ color: currentColor }}
//           >
//             {personalInfo.firstName} {personalInfo.lastName}
//           </h1>
//           <div className="w-20 h-1 bg-gray-400 mx-auto mb-4"></div>
//           {personalInfo.headline && (
//             <p className="text-basetext-gray-600 font-medium mb-4">{personalInfo.headline}</p>
//           )}
          
//           <div className="flex justify-center flex-wrap gap-6 text-sm text-gray-600">
//             {personalInfo.email && (
//               <span className="flex items-center gap-2">
//                 <FaEnvelope className="text-gray-500" /> 
//                 {personalInfo.email}
//               </span>
//             )}
//             {personalInfo.phone && (
//               <span className="flex items-center gap-2">
//                 <FaPhone className="text-gray-500" /> 
//                 {personalInfo.phone}
//               </span>
//             )}
//             {getLocationText(personalInfo) && (
//               <span className="flex items-center gap-2">
//                 <FaMapMarkerAlt className="text-gray-500" /> 
//                 {getLocationText(personalInfo)}
//               </span>
//             )}
//           </div>
//         </section>
        
//         {/* Two Column Layout */}
//         <div className="grid grid-cols-3 gap-8">
//           {/* Left Column */}
//           <div className="col-span-2">
//             {/* Career Objective */}
//             {profileSummary && (
//               <section className="page-section mb-6">
//                 <h2 
//                   className="text-basefont-bold mb-3 uppercase tracking-wide border-b-2 pb-2"
//                   style={{ borderColor: currentColor, color: currentColor }}
//                 >
//                   Career Objective
//                 </h2>
//                 <div
//                   className="text-gray-700 text-sm leading-relaxed"
//                   dangerouslySetInnerHTML={{ __html: profileSummary }}
//                 />
//               </section>
//             )}

//             {/* Experience */}
//             {shouldShowSection(workExperience) && (
//               <section className="page-section mb-6">
//                 <h2 
//                   className="text-basefont-bold mb-3 uppercase tracking-wide border-b-2 pb-2"
//                   style={{ borderColor: currentColor, color: currentColor }}
//                 >
//                   Experience
//                 </h2>
//                 <div className="space-y-6">
//                   {workExperience.filter(exp => !exp.hidden).map((exp) => (
//                     <div key={exp.id} className="break-inside-avoid">
//                       <div className="flex justify-between items-start mb-2">
//                         <div>
//                           <h3 className="text-basefont-bold text-gray-900">{exp.company}</h3>
//                           <p className="text-gray-700 font-semibold">{exp.title}</p>
//                         </div>
//                         <div className="text-right">
//                           <p className="text-gray-600 font-medium text-sm">
//                             {formatMonthYear(exp.startMonth, exp.startYear, 'short')} –{" "}
//                             {exp.currentlyWorking ? "Present" : formatMonthYear(exp.endMonth, exp.endYear, 'short')}
//                           </p>
//                           {exp.location && (
//                             <p className="text-gray-500 text-xs mt-1">{exp.location}</p>
//                           )}
//                         </div>
//                       </div>
//                       {exp.bullets?.length > 0 && (
//                         <ul className="list-disc ml-5 text-gray-700 text-sm space-y-1">
//                           {exp.bullets.map((bullet, i) => (
//                             <li key={`bullet-${exp.id}-${i}`}
//                               className="text-gray-700 text-sm leading-relaxed"
//                               dangerouslySetInnerHTML={{ __html: bullet }}
//                             />
//                           ))}
//                         </ul>
//                       )}
//                     </div>
//                   ))}
//                 </div>
//               </section>
//             )}
//           </div>

//           {/* Right Column */}
//           <div className="col-span-1">
//             {/* Contact */}
//             <section className="page-section mb-6">
//               <h2 
//                 className="text-basefont-bold mb-3 uppercase tracking-wide border-b-2 pb-2"
//                 style={{ borderColor: currentColor, color: currentColor }}
//               >
//                 Contact
//               </h2>
//               <div className="space-y-2 text-sm">
//                 {personalInfo.email && (
//                   <div>
//                     <strong>Email:</strong>
//                     <div>{personalInfo.email}</div>
//                   </div>
//                 )}
//                 {personalInfo.phone && (
//                   <div>
//                     <strong>Phone:</strong>
//                     <div>{personalInfo.phone}</div>
//                   </div>
//                 )}
//                 {getLocationText(personalInfo) && (
//                   <div>
//                     <strong>Address:</strong>
//                     <div>{getLocationText(personalInfo)}</div>
//                   </div>
//                 )}
//               </div>
//             </section>

//             {/* Skills */}
//             {skills?.length > 0 && (
//               <section className="page-section mb-6">
//                 <h2 
//                   className="text-basefont-bold mb-3 uppercase tracking-wide border-b-2 pb-2"
//                   style={{ borderColor: currentColor, color: currentColor }}
//                 >
//                   Skills
//                 </h2>
//                 <div className="space-y-4">
//                   {skills.map((category, idx) => (
//                     <div key={`skill-category-${idx}`} className="break-inside-avoid">
//                       <h4 className="font-semibold text-gray-800 text-sm mb-2">
//                         {category.categoryName.toUpperCase()}
//                       </h4>
//                       <div className="space-y-1">
//                         {category.skills.map((skill, i) => (
//                           <div
//                             key={`skill-${idx}-${i}`}
//                             className="text-gray-700 text-sm"
//                           >
//                             • {skill}
//                           </div>
//                         ))}
//                       </div>
//                     </div>
//                   ))}
//                 </div>
//               </section>
//             )}

//             {/* Education */}
//             {shouldShowSection(education) && (
//               <section className="page-section mb-6">
//                 <h2 
//                   className="text-basefont-bold mb-3 uppercase tracking-wide border-b-2 pb-2"
//                   style={{ borderColor: currentColor, color: currentColor }}
//                 >
//                   Education
//                 </h2>
//                 <div className="space-y-4">
//                   {education.filter(edu => !edu.hidden).map((edu) => (
//                     <div key={edu.id} className="break-inside-avoid">
//                       <h3 className="font-semibold text-gray-900 text-sm">{edu.degree}</h3>
//                       <p className="text-gray-700 text-sm">{edu.college}</p>
//                       <p className="text-gray-600 text-xs">
//                         {edu.startYear} - {edu.endYear}
//                       </p>
//                     </div>
//                   ))}
//                 </div>
//               </section>
//             )}
//           </div>
//         </div>

//       </div>
//     </PageBreakHandler>
//   );
// };

// export default ClassicTemplate;




"use client";
import { 
  FaEnvelope, FaPhone, FaMapMarkerAlt, FaBriefcase, 
  FaGraduationCap, FaGlobe, FaStar, FaAward,
  FaCertificate, FaBook, FaLanguage, FaHeart,
  FaLink, FaGithub, FaLinkedin, FaTwitter,
  FaFacebook, FaYoutube, FaInstagram,
  FaFolderOpen

} from "react-icons/fa";
import { SiEslint } from "react-icons/si";
import { MdLanguage } from "react-icons/md";
import { MdPermContactCalendar } from "react-icons/md";
import { GoGoal } from "react-icons/go";
import { 
  formatMonthYear, 
  getLocationText, 
  shouldShowSection 
} from "../../utils/resumeUtils";
import { FaSketch } from "react-icons/fa";
import PageBreakHandler from "../template/PageBreakHandler";
import { getPlatformIconObject } from "../../utils/resumeUtils";
import { getProficiencyDots } from "../../utils/resumeUtils";
const ClassicTemplate = ({ data, profileImage, currentFont, currentColor }) => {
  const { 
    personalInfo, 
    profileSummary, 
    projects, 
    workExperience, 
    education, 
    skills, 
    interests,
    socialLinks,
    certificates,
    publications,
    awards,
    achievements,
    awardsAchievements,
    languages 
  } = data;

  const fontClasses = {
    inter: 'font-inter',
    roboto: 'font-roboto', 
    opensans: 'font-open-sans',
    lato: 'font-lato',
    montserrat: 'font-montserrat',
    poppins: 'font-poppins',
    playfair: 'font-playfair',
    georgia: 'font-georgia',
    times: 'font-times'
  };

  const currentFontClass = fontClasses[currentFont] || 'font-inter';

  // Helper function to render social links



  return (
    <PageBreakHandler template="classic">
      <div className={`${currentFontClass}  text-gray-800 w-full h-screen`}>
        
        {/* Header Section */}
        <section className="page-section bg-[#ced5e6] px-6 py-10 mb-3">
          <h1 
            className="text-4xl font-bold mb-2 uppercase"
            style={{ color: currentColor }}
          >
            {personalInfo.firstName} {personalInfo.lastName}
          </h1>
        
          {personalInfo.headline && (
            <p className="text-basetext-gray-600 font-medium mb-4"
            style={{ color: currentColor }} >{personalInfo.headline}</p>
          )}
          
     
        </section>
        
        {/* Two Column Layout */}
        <div className="two-column-layout grid grid-cols-3 gap-10 ps-6 pe-20 ">
          
          {/* Left Column - Main Content */}
          <div className="left-column col-span-2 space-y-4">
            
            {/* Career Objective / Summary */}
            {profileSummary && (
              <section className="page-section">
                <h2 
                  className="text-base flex items-center gap-3 font-bold mb-3 uppercase tracking-wide border-b-2 pb-2"
                  style={{ borderColor: currentColor, color: currentColor }}
                >
                 <GoGoal /> Career Objective
                </h2>
                <div
                  className="text-gray-700 text-sm leading-relaxed"
                  dangerouslySetInnerHTML={{ __html: profileSummary }}
                />
              </section>
            )}

            {/* Work Experience */}
            {shouldShowSection(workExperience) && (
              <section className="page-section">
                <h2 
                  className="text-base flex items-center gap-3  font-bold mb-3 uppercase tracking-wide border-b-2 pb-2"
                  style={{ borderColor: currentColor, color: currentColor }}
                >
                 <FaBriefcase /> Professional Experience
                </h2>
                <div className="space-y-6">
                  {workExperience.filter(exp => !exp.hidden).map((exp) => (
                    <div key={exp.id} className="break-inside-avoid">
                      <div className="flex justify-between items-start mb-2">
                        <div>
                          <h3 className="text-basefont-bold text-gray-900">{exp.company}</h3>
                          {/* <p className="text-gray-700 flex item-center text-sm  font-semibold">{exp.title} </p>
                          {exp.employmentType && <span className="text-xs">{exp.employmentType}</span>}
                          <p className="flex gap-2 text-sm text-gray-600">
                        {exp.field && <span>{exp.field}</span>}

                      </p> */}
                                                 <p className="flex gap-2 text-sm text-gray-600">
                            {exp.employmentType && <span>{exp.employmentType}</span>} 
                            {exp.field && <span>{exp.field}</span>}
                          </p>
                        </div>
                        <div className="text-right">
                          <p className="text-gray-600 font-medium text-sm">
                            {formatMonthYear(exp.startMonth, exp.startYear, 'short')} –{" "}
                            {exp.currentlyWorking ? "Present" : formatMonthYear(exp.endMonth, exp.endYear, 'short')}
                          </p>
                          {exp.location && (
                            <p className="text-gray-500 text-xs mt-1">{exp.location}</p>
                          )}
                        </div>
                      </div>
                      {exp.description && (
                            <p className="text-gray-700 text-sm leading-relaxed"
                  dangerouslySetInnerHTML={{ __html: exp.description }} />
                          )}
                        <div
                  
                />
                      {exp.bullets?.length > 0 && (
                        <ul className="list-disc ml-5 mt-2 text-gray-700 text-sm ">
                          {exp.bullets.map((bullet, i) => (
                            <li key={`bullet-${exp.id}-${i}`}
                              className="text-gray-700 text-[12px] "
                              dangerouslySetInnerHTML={{ __html: bullet }}
                            />
                          ))}
                        </ul>
                      )}
                    </div>
                  ))}
                </div>
              </section>
            )}

       
        {/* Projects */}
        {shouldShowSection(projects) && (
          <section className="page-section mb-8">
            <h2 className="text-xl font-semibold text-gray-900 mb-4 pb-2 border-b border-gray-200 flex items-center gap-2"  
            style={{ borderColor: currentColor, color: currentColor }}
            >
              <FaFolderOpen /> Projects
            </h2>
            <div className="space-y-6">
              {projects.filter(project => !project.hidden).map((project) => (
                <div key={project.id} className="break-inside-avoid">
                  <div className="flex justify-between items-start mb-2">
                    <div>
                      <h3 className="text-basefont-semibold text-gray-900">{project.title}</h3>
                      {project.organization && (
                        <p className="text-gray-700 text-sm">{project.organization}</p>
                      )}
                    </div>
                    <div className="text-right">
                      <p className="text-gray-600 font-medium text-sm">
                        {formatMonthYear(project.startMonth, project.startYear, 'long')} –{" "}
                        {project.currentlyWorking ? "Present" : formatMonthYear(project.endMonth, project.endYear, 'long')}
                      </p>
                    </div>
                  </div>
                  {project.url && (
                    <a href={project.url} target="_blank" className="text-blue-600 text-sm hover:underline block mb-2 flex items-center gap-1">
                      <FaGlobe className="text-xs" /> View Project
                    </a>
                  )}
                  {project.description && (
                    <div
                      className="text-gray-700 text-sm leading-relaxed prose prose-sm max-w-none"
                      dangerouslySetInnerHTML={{ __html: project.description }}
                    />
                  )}
                  {project.bullets?.length > 0 && (
                    <ul className="list-disc ml-5 mt-2 text-gray-700 text-sm space-y-1">
                      {project.bullets.map((bullet, i) => (
                        <li
                          key={`project-bullet-${project.id}-${i}`}
                          className="text-gray-700 text-sm leading-relaxed"
                          dangerouslySetInnerHTML={{ __html: bullet }}
                        />
                      ))}
                    </ul>
                  )}
                </div>
              ))}
            </div>
          </section>
        )}



         
            {/* Publications */}
{shouldShowSection(publications) && (
  <section className="page-section">
    <h2 
      className="text-base flex items-center gap-3 font-bold mb-3 uppercase tracking-wide border-b-2 pb-2"
      style={{ borderColor: currentColor, color: currentColor }}
    >
      <FaBook /> Publications
    </h2>

    <div className="space-y-4">
      {publications.filter(pub => !pub.hidden).map((publication) => (
        <div key={publication.id} className="break-inside-avoid">
          {/* Header Row - Title Left, Date Right */}
          <div className="flex justify-between items-start">
            <h3 className="text-base font-bold text-gray-900 mb-1">
              {publication.title}
            </h3>

            {publication.publicationMonth && publication.publicationYear && (
              <p className="text-gray-600 text-xs text-right min-w-[100px]">
                Published:{" "}
                {formatMonthYear(
                  publication.publicationMonth,
                  publication.publicationYear,
                  "long"
                )}
              </p>
            )}
          </div>

          {/* Publisher */}
          {publication.publisher && (
            <p className="text-gray-700 text-sm mb-1">{publication.publisher}</p>
          )}

          {/* Authors */}
          {publication.authors && (
            <p className="text-gray-600 text-xs mb-1">
              <span className="font-semibold">Authors:</span> {publication.authors}
            </p>
          )}

          {/* Description */}
          {publication.description && (
            <div
              className="text-gray-700 text-sm leading-relaxed mt-2 text-left"
              dangerouslySetInnerHTML={{ __html: publication.description }}
            />
          )}

          {/* URL */}
          {publication.url && (
            <a
              href={publication.url}
              target="_blank"
              rel="noopener noreferrer"
              className="text-gray-600 flex items-center gap-2 text-xs mt-2 hover:underline"
            >
              <FaGlobe className="text-xs" /> View Publication
            </a>
          )}
        </div>
      ))}
    </div>
  </section>
)}

          </div>


          {/* Right Column - Sidebar */}
          <div className="right-column col-span-1 space-y-4">
            
            {/* Contact Information */}
            <section className="page-section">
              <h2 
                className="text-base flex items-center gap-3 font-bold mb-3 uppercase tracking-wide border-b-2 pb-2"
                style={{ borderColor: currentColor, color: currentColor }}
              >
                <MdPermContactCalendar /> Contact
              </h2>
              <div className="space-y-2 text-sm">
                {personalInfo.email && (
                  <div>
                    <strong className="block text-gray-700">Email:</strong>
                    <div className="text-gray-600">{personalInfo.email}</div>
                  </div>
                )}
                {personalInfo.phone && (
                  <div>
                    <strong className="block text-gray-700">Phone:</strong>
                    <div className="text-gray-600">{personalInfo.phone}</div>
                  </div>
                )}
                {getLocationText(personalInfo) && (
                  <div>
                    <strong className="block text-gray-700">Location:</strong>
                    <div className="text-gray-600">{getLocationText(personalInfo)}</div>
                  </div>
                )}

                {socialLinks && socialLinks.length > 0 && (
                  <div className="flex flex-col gap-1">
                 
                         {socialLinks && socialLinks.length > 0 && (
                                        <div className="">
                          
                                            {socialLinks.map((link, index) => {
                                              const IconComponent = getPlatformIconObject(link.platform);
                                              return (
                                                <a 
                                                  key={index}
                                                  href={link.url}
                                                  target="_blank"
                                                  rel="noopener noreferrer"
                                                  className="flex items-center gap-1 transition-colors text-sm"
                                                >
                                                  {IconComponent}
                                                  {link.customName ? <span>{link.customName}</span> : <span>{link.platform}</span>}
                                                </a>
                                              );
                                            })}
                                          </div>
                                    
                                      )}
                    </div>
                )}

              </div>
            </section>

            {/* Skills */}
            {skills?.length > 0 && (
              <section className="page-section">
                <h2 
                  className="text-base flex items-center gap-3 font-bold mb-3 uppercase tracking-wide border-b-2 pb-2"
                  style={{ borderColor: currentColor, color: currentColor }}
                >
                 <FaSketch /> Skills
                </h2>
                <div className="space-y-4">
                  {skills.map((category, idx) => (
                    <div key={`skill-category-${idx}`} className="break-inside-avoid">
                      <h4 className="font-semibold text-gray-800 text-sm mb-2">
                        {category.categoryName.toUpperCase()}
                      </h4>
                      <div className="flex flex-wrap gap-x-3 gap-y-2">
                        {category.skills.map((skill, i) => (
                          <div
                            key={`skill-${idx}-${i}`}
                            className="text-gray-700 text-sm"
                          >
                            • {skill}
                          </div>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </section>
            )}

            {/* Education */}
            {shouldShowSection(education) && (
              <section className="page-section">
                <h2 
                  className="text-base flex items-center gap-3 font-bold mb-3 uppercase tracking-wide border-b-2 pb-2"
                  style={{ borderColor: currentColor, color: currentColor }}
                >
                 <FaGraduationCap /> Education
                </h2>
         
            {/* <div className="space-y-4">
              {education.filter(edu => !edu.hidden).map((edu) => (
                <div key={edu.id} className="break-inside-avoid">
                  <div className="flex justify-between items-start">
                    <div>
                      <h3 className="text-basefont-semibold text-gray-900">{edu.degree}</h3>
                      <p className="text-gray-700">{edu.college}</p>
                      {edu.specialisation && (
                        <p className="text-gray-600 text-sm">Specialization: {edu.specialisation}</p>
                      )}
                    </div>
                    <div className="text-right">
                      <p className="text-gray-600 font-medium text-sm">
                        {formatMonthYear(edu.startMonth, edu.startYear, 'long')} –{" "}
                        {edu.currentlyStudying ? "Present" : formatMonthYear(edu.endMonth, edu.endYear, 'long')}
                      </p>
                      {edu.marks && (
                        <p className="text-gray-500 text-xs mt-1">GPA: {edu.marks}</p>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div> */}
          </section>
        )}
  {shouldShowSection(education) && (
              <section className="page-section">
                <h2
                  className="text-base flex items-center gap-3 font-bold mb-3 uppercase tracking-wide border-b pb-1"
                  style={{
                    borderColor: currentColor || "#9CA3AF",
                    color: currentColor || "inherit",
                  }}
                >
                 <FaGraduationCap /> Education
                </h2>
                <div className="space-y-3">
                  {education
                    .filter((edu) => !edu.hidden)
                    .map((edu) => (
                      <div key={edu.id} className="text-sm text-gray-700 leading-snug">
                        {edu.course && (
                          <h3 className="font-semibold text-gray-900 text-sm mb-1">
                            {edu.course}
                          </h3>
                        )}
                        {(edu.college || edu.level) && (
                          <p className="text-gray-600 text-sm mb-1">
                            {edu.level} {edu.college && ` • ${edu.college}`} 
                          </p>
                        )}
                        {edu.specialisation && (
                          <p className="text-gray-500 text-sm mb-1">
                            <strong>Specialization:</strong> {edu.specialisation}
                          </p>
                        )}
                        <p className="text-gray-400 text-xs">
                          {formatMonthYear(edu.startMonth, edu.startYear, "short")} –{" "}
                          {edu.currentlyStudying
                            ? "Present"
                            : formatMonthYear(edu.endMonth, edu.endYear, "short")}
                        </p>
                        {edu.marks && (
                          <p className="text-gray-500 text-xs mt-0.5">
                            <strong>GPA:</strong> {edu.marks}
                          </p>
                        )}
                      </div>
                    ))}
                </div>
              </section>
            )}

    
            
 {/* Certificates */}
            {shouldShowSection(certificates) && (
              <section className="page-section">
                <h2 
                  className="text-base flex items-center gap-3 font-bold mb-3 uppercase tracking-wide border-b pb-2"
                  style={{
                    borderColor: currentColor || "#9CA3AF",
                    color: currentColor || "inherit"
                  }}
                >
                 <FaCertificate /> Certifications
                </h2>
                <div className="space-y-3">
                  {certificates.filter(cert => !cert.hidden).map((cert) => (
                    <div key={cert.id} className="break-inside-avoid">
                      <div>
                        <h3 className="text-base font-semibold text-gray-600">{cert.name}</h3>
                        <p className="text-gray-700 text-sm">{cert.authority}</p>
                        {cert.issueDate && <p className="text-gray-600 text-xs mb-2">Issued: {cert.issueDate}</p>}
                        {cert.media && (
                          <a
                            href={typeof cert.media === "string" ? cert.media : URL.createObjectURL(cert.media)}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="font-medium text-sm text-gray-700 flex items-center gap-1"
                          >
                            <FaGlobe className="text-xs" /> View Link
                          </a>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </section>
            )}
            {/* Awards & Achievements */}
      
{/* Awards & Achievements */}
{shouldShowSection(awardsAchievements) && (
  <section className="page-section mb-6">

       <h2 
                  className="text-base flex items-center gap-3 font-bold mb-3 uppercase tracking-wide border-b-2 pb-2"
                  style={{ borderColor: currentColor, color: currentColor }}
                >
                 <FaAward /> Awards & Achievements
                </h2>
    <div className="space-y-3">
      {awardsAchievements
        .filter(item => !item.hidden)
        .map((item) => (
          <div key={item.id} className="break-inside-avoid">
            <h3 className="text-base font-semibold text-gray-900">{item.name}</h3>
            <p className="text-gray-700 text-sm flex items-center">
              <span>Issued by: {item.issuer}</span>
              {/* {item.media && (
                <span>
                  <a
                    target="_blank"
                    href={`${item.media}`}
                    className="ms-3 font-bold text-gray-700 flex items-center gap-1"
                  >
                    <FaGlobe className="text-xs" /> View Link
                  </a>
                </span>
              )} */}
              
            </p>
             {item.media && (
                              <p>
          <a
                                  href={typeof item.media === "string" ? item.media : URL.createObjectURL(item.media)}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="font-bold text-gray-700 flex items-center gap-1"
                                >
                               <FaGlobe className="text-xs" /> View Link
                                </a>
                              </p>
                      
                            
                            )}
            {item.description && (
              <div
                className="text-gray-700 text-sm leading-relaxed prose prose-sm max-w-none"
                dangerouslySetInnerHTML={{ __html: item.description }}
              />
            )}
          </div>
        ))}
    </div>
  </section>
)}


        
        {/* Interests */}
        {interests?.length > 0 && (
          <section className="page-section mb-6">
      

                      <h2 
                className="text-base flex items-center gap-3 font-bold mb-3 uppercase tracking-wide border-b-2 pb-2"
                style={{ borderColor: currentColor, color: currentColor }}
              >
                <SiEslint /> Professional Interests
              </h2>
            <div className="flex flex-wrap gap-2">
              {interests.map((interest, idx) => (
                <span
                  key={`interest-${idx}`}
                  className=" text-gray-800  text-sm"
                >
                  {interest}
                </span>
              ))}
            </div>
          </section>
        )}

        {/* Languages */}
        {languages?.length > 0 && (
          <section className="page-section mb-6">
         
         
                  <h2 
                className="text-base flex items-center gap-3 font-bold mb-3 uppercase tracking-wide border-b-2 pb-2"
                style={{ borderColor: currentColor, color: currentColor }}
              >
             
                <MdLanguage /> Languages
              </h2>
            <div className="flex flex-col gap-3">
              {languages.map((language, idx) => (
                <div
                  key={`language-${idx}`}
                  className="flex items-center justify-between w-full break-inside-avoid"
                >
                  <div className="text-gray-800 font-medium">
                    {language.language || "Unknown"}
                  </div>
                  {/* {getProficiencyDots(language.proficiency)} */}
                </div>
              ))}
            </div>
          </section>
        )}
     
          </div>
        </div>
      </div>
    // </PageBreakHandler>
  );
};

export default ClassicTemplate;