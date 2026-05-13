import { NextResponse } from 'next/server';
import { ResumeData } from '@/types/resume';

export async function POST(request: Request) {
  try {
    const { resumeText, jdText, jdImageBase64, apiKey } = await request.json();

    if (!resumeText) {
      return NextResponse.json({ error: 'Missing resume text' }, { status: 400 });
    }

    // 这里是未来调用 OpenAI 或大模型的预留逻辑
    /*
    if (apiKey) {
      const response = await fetch('https://api.openai.com/v1/chat/completions', { ... });
      // ...
    }
    */

    // 模拟的延迟
    await new Promise((resolve) => setTimeout(resolve, 2000));

    // 返回一份结构化的 Mock 数据
    const mockData: ResumeData = {
      name: "张三 (Mock)",
      title: "高级前端开发工程师",
      summary: "拥有 5 年前端开发经验，熟练掌握 React, Next.js。本次简历已根据 JD 进行了智能优化，突出了全栈能力和性能优化经验。",
      contact: {
        phone: "138-xxxx-xxxx",
        email: "zhangsan@example.com"
      },
      education: [
        {
          school: "某重点大学",
          degree: "本科",
          major: "计算机科学与技术",
          startDate: "2015-09",
          endDate: "2019-06"
        }
      ],
      experience: [
        {
          company: "某知名互联网公司",
          position: "前端开发工程师",
          startDate: "2019-07",
          endDate: "2024-05",
          description: [
            "负责核心业务线的前端架构设计与开发。",
            "【AI 优化新增】主导了项目的首屏性能优化，将 FCP 从 2.5s 降低至 0.8s，契合 JD 中的“性能调优”要求。",
            "带领 3 人前端小组，完成多个重要迭代。"
          ]
        }
      ],
      projects: [
        {
          name: "AI 简历生成系统",
          role: "核心开发者",
          description: [
            "使用 Next.js 构建全栈应用。",
            "集成大语言模型，实现自动化简历生成。"
          ]
        }
      ],
      skills: ["React", "TypeScript", "Next.js", "Node.js", "前端性能优化"]
    };

    return NextResponse.json({ success: true, data: mockData });
  } catch (error) {
    console.error('Rewrite error:', error);
    return NextResponse.json({ error: 'Failed to rewrite resume' }, { status: 500 });
  }
}
