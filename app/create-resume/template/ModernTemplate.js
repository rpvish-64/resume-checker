

"use client";
import { 
  FaEnvelope, FaPhone, FaMapMarkerAlt, FaBriefcase, 
  FaGraduationCap, FaGlobe, FaStar, FaAward,
  FaCertificate, FaBook, FaFolderOpen
} from "react-icons/fa";
import { 
  formatMonthYear, 
  getLocationText, 
  shouldShowSection 
} from "../../utils/resumeUtils";
import { MdOutlineSportsBasketball } from "react-icons/md";
import { IoTodayOutline } from "react-icons/io5";
import { useSelector } from "react-redux";
import { FaLinkedinIn, FaGithub, FaTwitter, FaFacebook, FaYoutube, FaInstagram } from "react-icons/fa";
import { getPlatformIconObject } from "../../utils/resumeUtils";
import  PageBreakHandler  from "./PageBreakHandler";
import Page from "@/app/course/page";
const ModernTemplate = ({ data, profileImage, currentFont, currentColor }) => {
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
    awardsAchievements,
    languages 
  } = data;

  const currentUser = useSelector((state) => state.users?.currentUser);
  const avatarSrc = profileImage || currentUser?.avatar || personalInfo?.avatar;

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

  // Platform icons function - CORRECTED
  // function getPlatformIconObject(platform) {
  //   const platformIcons = {
  //     linkedin: FaLinkedinIn,
  //     github: FaGithub,
  //     twitter: FaTwitter,
  //     facebook: FaFacebook,
  //     youtube: FaYoutube,
  //     instagram: FaInstagram,
  //     website: FaGlobe,
  //     portfolio: MdOutlineSportsBasketball
  //   };

  //   const IconComponent = platformIcons[platform?.toLowerCase()] || IoTodayOutline;
  //   return <IconComponent className="text-gray-600" />;
  // }

  return (
    <PageBreakHandler templace="modern">
<div className={`${currentFontClass} bg-white  min-h-screen text-gray-800 w-full`}>
        
        {/* Header Section */}
        <section className="page-section border-b border-gray-400 p-6">
          <div className="flex gap-5 items-center">
            <div className="mt-4 md:mt-0 md:ml-6 flex items-center">
              {avatarSrc ? (
                <div className="w-24 h-24 rounded-full overflow-hidden">
                  <img src={avatarSrc} alt="profile" className="w-full h-full object-cover" />
                </div>
              ) : (
                <div className="w-24 h-24 rounded-full bg-blue-600 flex items-center justify-center text-white font-bold text-xl">
                  {personalInfo?.firstName?.[0] || "U"}
                </div>
              )}
            </div>
            <div>
              <h1 
                className="text-3xl font-bold mb-2 uppercase"
                style={{ color: currentColor }}
              >
                {personalInfo?.firstName} {personalInfo?.lastName}
              </h1>
              {personalInfo?.headline && (
                <p 
                  className="text-base text-gray-600 font-medium mb-4"
                  style={{ color: currentColor }}
                >
                  {personalInfo.headline}
                </p>
              )}
            </div>
          </div>
        </section>
        
        {/* Two Column Layout */}
        <div className="two-column-layout grid grid-cols-3 gap-6 ps-6 pe-20">
          
          {/* Left Column - Main Content */}
          <div className="left-column col-span-2 border-r pt-3 border-gray-400 space-y-4 pe-10">
            
            {/* Career Objective / Summary */}
            {profileSummary && (
              <section className="page-section">
                <h2 
                  className="text-base flex items-center gap-3 font-bold mb-3 uppercase tracking-wide border-b pb-2"
                  style={{
                    borderColor: currentColor || "#9CA3AF",
                    color: currentColor || "inherit"
                  }}
                >
                  Career Objective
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
                  className="text-base flex items-center gap-3 font-bold mb-3 uppercase tracking-wide border-b"
                  style={{
                    borderColor: currentColor || "#9CA3AF",
                    color: currentColor || "inherit"
                  }}
                >
                  Professional Experience
                </h2>
                <div className="space-y-6">
                  {workExperience.filter(exp => !exp.hidden).map((exp) => (
                    <div key={exp.id} className="break-inside-avoid">
                      <div className="flex justify-between items-start mb-2">
                        <div>
                          <h3 className="text-base text-gray-900 font-semibold">{exp.company}</h3>
                          <p className="text-gray-700 text-sm">{exp.title}</p>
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
                        <p 
                          className="text-gray-700 text-sm leading-relaxed"
                          dangerouslySetInnerHTML={{ __html: exp.description }} 
                        />
                      )}
                      {exp.bullets?.length > 0 && (
                        <ul className="list-disc ml-5 mt-2 text-gray-700 text-sm">
                          {exp.bullets.map((bullet, i) => (
                            <li 
                              key={`bullet-${exp.id}-${i}`}
                              className="text-gray-700 text-[12px]"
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
              <section className="page-section">
                <h2 
                  className="text-base flex items-center gap-3 font-bold mb-3 uppercase tracking-wide border-b"
                  style={{
                    borderColor: currentColor || "#9CA3AF",
                    color: currentColor || "inherit"
                  }}
                >
                  Projects
                </h2>
                <div className="space-y-6">
                  {projects.filter(project => !project.hidden).map((project) => (
                    <div key={project.id} className="break-inside-avoid">
                      <div className="flex justify-between items-start mb-2">
                        <div>
                          <h3 className="text-base font-semibold text-gray-900">{project.title}</h3>
                          {project.organization && (
                            <p className="text-gray-700 text-sm">{project.organization}</p>
                          )}
                        </div>
                        <div className="text-right">
                          <p className="text-gray-600 font-medium text-sm">
                            {formatMonthYear(project.startMonth, project.startYear, 'short')} –{" "}
                            {project.currentlyWorking ? "Present" : formatMonthYear(project.endMonth, project.endYear, 'short')}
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
                          className="text-gray-700 text-sm leading-relaxed"
                          dangerouslySetInnerHTML={{ __html: project.description }}
                        />
                      )}
                      {project.bullets?.length > 0 && (
                        <ul className="list-disc ml-5 mt-2 text-gray-700 text-sm">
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
                   Publications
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
          <div className="right-column col-span-1 pt-3 space-y-4">
            
            {/* Contact Information */}
            <section className="page-section">
              <h2 
                className="text-base flex items-center gap-3 font-bold mb-2 uppercase tracking-wide border-b pb-1"
                style={{
                  borderColor: currentColor || "#9CA3AF",
                  color: currentColor || "inherit"
                }}
              >
                Contact
              </h2>
              <div className="space-y-2 text-sm">
                {personalInfo?.email && (
                  <div className="flex flex-wrap gap-1">
                    <strong className="block text-gray-700">Email:</strong>
                    <div className="text-gray-600">{personalInfo.email}</div>
                  </div>
                )}
                {personalInfo?.phone && (
                  <div className="flex flex-wrap gap-1">
                    <strong className="block text-gray-700">Phone:</strong>
                    <div className="text-gray-600">{personalInfo.phone}</div>
                  </div>
                )}
                {getLocationText(personalInfo) && (
                  <div className="flex flex-wrap gap-1">
                    <strong className="block text-gray-700">Location:</strong>
                    <div className="text-gray-600">{getLocationText(personalInfo)}</div>
                  </div>
                )}
                
                {/* Social Links */}
                {socialLinks && socialLinks.length > 0 && (
                  <div className="mt-3">
                    <h2 
                      className="text-base flex items-center gap-3 font-bold mb-3 uppercase tracking-wide border-b pb-1"
                      style={{
                        borderColor: currentColor || "#9CA3AF",
                        color: currentColor || "inherit"
                      }}
                    >
                      Social Links
                    </h2>
                    <div className="flex flex-col gap-1">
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
                  </div>
                )}
              </div>
            </section>

            {/* Skills */}
            {skills?.length > 0 && (
              <section className="page-section">
                <h2 
                  className="text-base flex items-center gap-3 font-bold mb-3 uppercase tracking-wide border-b pb-2"
                  style={{
                    borderColor: currentColor || "#9CA3AF",
                    color: currentColor || "inherit"
                  }}
                >
                  Skills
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
                  className="text-base flex items-center gap-3 font-bold mb-3 uppercase tracking-wide border-b pb-1"
                  style={{
                    borderColor: currentColor || "#9CA3AF",
                    color: currentColor || "inherit",
                  }}
                >
                  Education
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
                  Certifications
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
            {shouldShowSection(awardsAchievements) && (
              <section className="page-section">
                <h2 
                  className="text-base flex items-center gap-3 font-bold mb-3 uppercase tracking-wide border-b pb-2"
                  style={{
                    borderColor: currentColor || "#9CA3AF",
                    color: currentColor || "inherit"
                  }}
                >
                  Awards & Achievements
                </h2>
                <div className="space-y-3">
                  {awardsAchievements
                    .filter(item => !item.hidden)
                    .map((item) => (
                      <div key={item.id} className="break-inside-avoid">
                        <h3 className="text-base font-semibold text-gray-900">{item.title}</h3>
                        <p className="text-gray-700 text-sm flex items-center">
                          <span>Issued by: {item.issuer}</span>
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
              <section className="page-section">
                <h2 
                  className="text-base flex items-center gap-3 font-bold mb-2 uppercase tracking-wide border-b pb-1"
                  style={{
                    borderColor: currentColor || "#9CA3AF",
                    color: currentColor || "inherit"
                  }}
                >
                  Professional Interests
                </h2>
                <div className="flex flex-wrap gap-2">
                  {interests.map((interest, idx) => (
                    <span
                      key={`interest-${idx}`}
                      className="text-gray-800 text-sm"
                    >
                      {interest}
                    </span>
                  ))}
                </div>
              </section>
            )}

            {/* Languages */}
            {/* {languages?.length > 0 && (
              <section className="page-section">
                <h2 
                  className="text-base flex items-center gap-3 font-bold mb-2 uppercase tracking-wide border-b pb-1"
                  style={{
                    borderColor: currentColor || "#9CA3AF",
                    color: currentColor || "inherit"
                  }}
                >
                  Languages
                </h2>
                <div className="flex flex-col gap-1">
                  {languages.map((language, idx) => (
                    <div
                      key={`language-${idx}`}
                      className="flex items-center justify-between w-full break-inside-avoid"
                    >
                      <p className="text-gray-600">
                        {language || "Unknown"}
                      </p>
                    </div>
                  ))}
                </div>
              </section>
            )} */}
            {/* Languages - Simple Layout */}
{languages?.length > 0 && (
  <section className="page-section">
    <h2 
      className="text-base flex items-center gap-3 font-bold mb-3 uppercase tracking-wide border-b pb-2"
      style={{
        borderColor: currentColor || "#9CA3AF",
        color: currentColor || "inherit"
      }}
    >
      Languages
    </h2>
    <div className="grid grid-cols-1 ">
      {languages.map((language, idx) => (
        <div
          key={`language-${idx}`}
          className="flex justify-between items-center py-1"
        >
          <span className="text-gray-700 text-sm">
            {language.language || language}
          </span>
          <span className="text-gray-500 text-xs px-2 py-1 rounded capitalize">
            {language.proficiency || "Intermediate"}
          </span>
        </div>
      ))}
    </div>
  </section>
)}
          </div>
        </div>
      </div>
    </PageBreakHandler>
  );
};

export default ModernTemplate;