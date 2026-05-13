"use client";

import { useState, useRef } from "react";
import styles from "./page.module.css";
import { ResumeData } from "@/types/resume";

export default function Home() {
  const [isUploading, setIsUploading] = useState(false);
  const [extractedText, setExtractedText] = useState("");
  const [jdText, setJdText] = useState("");
  const [isRewriting, setIsRewriting] = useState(false);
  const [resumeData, setResumeData] = useState<ResumeData | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileUpload = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    setIsUploading(true);
    try {
      const formData = new FormData();
      formData.append("file", file);

      const response = await fetch("/api/parse-pdf", {
        method: "POST",
        body: formData,
      });

      if (!response.ok) {
        throw new Error("Failed to parse PDF");
      }

      const data = await response.json();
      setExtractedText(data.text);
    } catch (error) {
      console.error(error);
      alert("Resume parsing failed. Please try again.");
    } finally {
      setIsUploading(false);
      if (fileInputRef.current) {
        fileInputRef.current.value = "";
      }
    }
  };

  const triggerFileInput = () => {
    fileInputRef.current?.click();
  };

  const handleRewrite = async () => {
    if (!extractedText) {
      alert("Please upload and parse a resume first.");
      return;
    }
    
    setIsRewriting(true);
    try {
      const response = await fetch("/api/rewrite-resume", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          resumeText: extractedText,
          jdText: jdText,
        }),
      });

      if (!response.ok) throw new Error("Rewrite failed");

      const data = await response.json();
      setResumeData(data.data);
    } catch (error) {
      console.error(error);
      alert("AI generation failed. Please try again.");
    } finally {
      setIsRewriting(false);
    }
  };

  return (
    <div className={styles.workspace}>
      <header className={styles.header}>
        <div className={styles.logo}>Resume AI Pro</div>
        <div className={styles.actions}>
          <button className={styles.secondaryButton}>Settings</button>
          <button className={styles.primaryButton}>Export PDF</button>
        </div>
      </header>

      <main className={styles.mainContent}>
        <section className={styles.leftPanel}>
          
          <div className={styles.card}>
            <h2 className={styles.cardTitle}>Source Document</h2>
            <input 
              type="file" 
              accept="application/pdf"
              style={{ display: "none" }}
              ref={fileInputRef}
              onChange={handleFileUpload}
            />
            <div className={styles.uploadArea} onClick={triggerFileInput}>
              <span className={styles.uploadIcon}>📄</span>
              <p>{isUploading ? "Parsing document..." : "Click or drag your PDF here"}</p>
            </div>
          </div>

          <div className={styles.card}>
            <h2 className={styles.cardTitle}>Target Role (JD)</h2>
            <textarea 
              className={styles.jdInput} 
              placeholder="Paste job description requirements to tailor your resume..."
              rows={6}
              value={jdText}
              onChange={(e) => setJdText(e.target.value)}
            />
            <button className={styles.uploadImageBtn}>+ Upload JD Screenshot</button>
          </div>

          <button 
            className={styles.generateButton}
            onClick={handleRewrite}
            disabled={isRewriting || !extractedText}
          >
            {isRewriting ? "AI Analyzing..." : "Generate Smart Resume"}
          </button>

        </section>

        <section className={styles.rightPanel}>
          <div className={styles.previewContainer}>
            <div className={styles.resumePaper}>
              {resumeData ? (
                <>
                  <header className={styles.resumeHeader}>
                    <h1 className={styles.resumeName}>{resumeData.name}</h1>
                    <div className={styles.resumeTitle}>{resumeData.title}</div>
                    <div className={styles.resumeContact}>
                      <div className={styles.resumeContactItem}>📞 {resumeData.contact.phone}</div>
                      <div className={styles.resumeContactItem}>✉️ {resumeData.contact.email}</div>
                    </div>
                  </header>

                  <div className={styles.resumeBody}>
                    <div className={styles.mainColumn}>
                      <section className={styles.resumeSection}>
                        <h3 className={styles.resumeSectionTitle}>Experience</h3>
                        {resumeData.experience.map((exp, index) => (
                          <div key={index} className={styles.expItem}>
                            <div className={styles.expHeader}>
                              <span className={styles.expCompany}>{exp.company}</span>
                              <span className={styles.expDate}>{exp.startDate} — {exp.endDate}</span>
                            </div>
                            <div className={styles.expPosition}>{exp.position}</div>
                            <ul className={styles.expDesc}>
                              {exp.description.map((item, idx) => {
                                const isAI = item.includes('【AI 优化新增】');
                                const text = item.replace('【AI 优化新增】', '');
                                return (
                                  <li key={idx}>
                                    {isAI ? <span className={styles.aiHighlight}>{text}</span> : text}
                                  </li>
                                );
                              })}
                            </ul>
                          </div>
                        ))}
                      </section>

                      {resumeData.projects && resumeData.projects.length > 0 && (
                        <section className={styles.resumeSection}>
                          <h3 className={styles.resumeSectionTitle}>Projects</h3>
                          {resumeData.projects.map((proj, index) => (
                            <div key={index} className={styles.expItem}>
                              <div className={styles.expHeader}>
                                <span className={styles.expCompany}>{proj.name}</span>
                              </div>
                              <div className={styles.expPosition}>{proj.role}</div>
                              <ul className={styles.expDesc}>
                                {proj.description.map((item, idx) => (
                                  <li key={idx}>{item}</li>
                                ))}
                              </ul>
                            </div>
                          ))}
                        </section>
                      )}
                    </div>

                    <div className={styles.sideColumn}>
                      <section className={styles.resumeSection}>
                        <h3 className={styles.resumeSectionTitle}>Profile</h3>
                        <p className={styles.resumeSummary}>{resumeData.summary}</p>
                      </section>

                      <section className={styles.resumeSection}>
                        <h3 className={styles.resumeSectionTitle}>Skills</h3>
                        <div className={styles.skillsGrid}>
                          {resumeData.skills.map((skill, index) => (
                            <span key={index} className={styles.skillTag}>{skill}</span>
                          ))}
                        </div>
                      </section>

                      <section className={styles.resumeSection}>
                        <h3 className={styles.resumeSectionTitle}>Education</h3>
                        {resumeData.education.map((edu, index) => (
                          <div key={index} className={styles.expItem}>
                            <div className={styles.expCompany} style={{fontSize: '1rem'}}>{edu.school}</div>
                            <div className={styles.expPosition} style={{color: '#4b5563', marginBottom: '4px'}}>{edu.degree} in {edu.major}</div>
                            <div className={styles.expDate} style={{display: 'inline-block'}}>{edu.endDate}</div>
                          </div>
                        ))}
                      </section>
                    </div>
                  </div>
                </>
              ) : extractedText ? (
                <div style={{ padding: '64px', whiteSpace: "pre-wrap", fontSize: "0.85rem", color: "#4b5563", fontFamily: "monospace", lineHeight: "1.6" }}>
                  <div style={{ borderBottom: "1px solid #e5e7eb", paddingBottom: "12px", marginBottom: "24px", textTransform: "uppercase", letterSpacing: "0.05em", color: "#111827", fontWeight: "700" }}>
                    Raw Extracted Source
                  </div>
                  {extractedText}
                </div>
              ) : (
                <div className={styles.placeholder}>
                  Upload a resume to generate your professional template.
                </div>
              )}
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
