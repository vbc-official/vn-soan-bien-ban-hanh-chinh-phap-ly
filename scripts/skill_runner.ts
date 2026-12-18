import fs from "node:fs";
import path from "node:path";

export interface SkillInputSpec {
  field: string;
  detail: string;
}

export interface WorkflowStepSpec {
  stepTitle: string;
  actions: string[];
}

export interface SkillSpecification {
  id: string;
  slug: string;
  title: string;
  description: string;
  category: string;
  language: string;
  inputsRequired: SkillInputSpec[];
  workflowSteps: WorkflowStepSpec[];
  rules: string[];
  pitfalls: string[];
  checklist: string[];
}

export interface ValidationSummary {
  slug: string;
  ready: boolean;
  readinessPercent: number;
  presentFields: string[];
  missingFields: string[];
}

export const SKILL_SPEC: SkillSpecification = {
  "id": "502",
  "slug": "vn-soan-bien-ban-hanh-chinh-phap-ly",
  "title": "Soạn thảo Biên bản Làm việc, Biên bản Họp và Biên bản Bàn giao Chuẩn Thể thức Nhà nước",
  "description": "Soạn thảo Biên bản họp, biên bản làm việc với cơ quan quản lý, biên bản kiểm tra, bàn giao tài sản/hồ sơ chuẩn kỹ thuật A4 Nghị định 30/2020/NĐ-CP có giá trị chứng cứ pháp lý.",
  "category": "Văn bản Hành chính NĐ 30/2020, Hợp đồng & Thủ tục Hành chính",
  "language": "vi",
  "nd30Compliant": true,
  "inputsRequired": [
    {
      "field": "Loại biên bản",
      "detail": "Biên bản họp, Biên bản làm việc, Biên bản bàn giao hoặc Biên bản vi phạm/kiểm tra."
    },
    {
      "field": "Thời gian và địa điểm",
      "detail": "Giờ bắt đầu, giờ kết thúc, ngày tháng năm và địa chỉ cụ thể."
    },
    {
      "field": "Thành phần tham dự",
      "detail": "Họ tên, chức vụ, đơn vị công tác của chủ tọa, thư ký và các bên liên quan."
    },
    {
      "field": "Nội dung & Kết luận",
      "detail": "Các nội dung trao đổi, ý kiến bảo lưu (nếu có) và quyết nghị/kết luận cuối cùng."
    }
  ],
  "workflowSteps": [
    {
      "stepTitle": "Thiết lập thể thức đầu trang và thông tin định danh",
      "actions": [
        "Áp dụng khổ A4, lề chuẩn NĐ 30/2020, Times New Roman cỡ 13-14, chữ đen, đánh số trang canh giữa lề trên ẩn trang 1.",
        "Ghi rõ Quốc hiệu, Tiêu ngữ, Tên cơ quan/tổ chức, Tên loại 'BIÊN BẢN' (in hoa đậm) và trích yếu nội dung."
      ]
    },
    {
      "stepTitle": "Ghi nhận trung thực diễn biến và ý kiến các bên",
      "actions": [
        "Ghi chính xác giờ khai mạc, thành phần có mặt/vắng mặt, nội dung từng vấn đề thảo luận và ý kiến phát biểu.",
        "Nếu là biên bản bàn giao, lập bảng liệt kê rõ số lượng, tình trạng thực tế, hồ sơ kèm theo."
      ]
    },
    {
      "stepTitle": "Hoàn thiện kết luận, giờ kết thúc và chữ ký",
      "actions": [
        "Ghi rõ giờ kết thúc, số bản lập có giá trị pháp lý như nhau và chữ ký giáp lai nếu biên bản có nhiều trang.",
        "Bố trí khối chữ ký của Chủ tọa và Thư ký (hoặc đại diện các bên) cân đối, không để rớt dòng sang trang trống."
      ]
    }
  ],
  "rules": [
    "Biên bản nhiều trang bắt buộc đánh số trang từ trang 2 ở lề trên và ký nháy/đóng dấu giáp lai giữa các trang.",
    "Mọi sửa chữa trực tiếp trên biên bản giấy phải có chữ ký xác nhận của các bên ngay bên lề."
  ],
  "pitfalls": [
    "Thiếu giờ kết thúc cuộc họp hoặc thiếu số lượng bản gốc được lập.",
    "Không ghi ý kiến bảo lưu của thành viên không đồng ý."
  ],
  "checklist": [
    "Biên bản hoàn chỉnh chuẩn thể thức NĐ 30/2020/NĐ-CP",
    "Đầy đủ thời gian bắt đầu/kết thúc, thành phần, kết luận và chữ ký xác nhận"
  ]
};

export function createInputTemplate(): Record<string, string> {
  const template: Record<string, string> = {};
  for (const item of SKILL_SPEC.inputsRequired) {
    template[item.field] = "";
  }
  return template;
}

export function validateSkillInput(payload: Record<string, unknown>): ValidationSummary {
  const presentFields: string[] = [];
  const missingFields: string[] = [];
  for (const item of SKILL_SPEC.inputsRequired) {
    const raw = payload[item.field];
    const hasValue = raw !== undefined && raw !== null && String(raw).trim().length > 0;
    if (hasValue) presentFields.push(item.field);
    else missingFields.push(item.field);
  }
  const total = SKILL_SPEC.inputsRequired.length;
  const readinessPercent = total > 0 ? Math.round((presentFields.length / total) * 1000) / 10 : 100;
  return { slug: SKILL_SPEC.slug, ready: missingFields.length === 0, readinessPercent, presentFields, missingFields };
}

export function buildDetailedAuditReport(payload: Record<string, unknown>): string {
  const summary = validateSkillInput(payload);
  const lines: string[] = [
    `# Audit Report: [${SKILL_SPEC.id}] ${SKILL_SPEC.title}`,
    `- Ready: ${summary.ready}`,
    `- Readiness: ${summary.readinessPercent}%`,
    `- Missing: ${summary.missingFields.join(", ") || "None"}`,
    "",
    "## Workflow Steps",
  ];
  SKILL_SPEC.workflowSteps.forEach((step, idx) => {
    lines.push(`${idx + 1}. **${step.stepTitle}**`);
    step.actions.forEach((a) => lines.push(`   - ${a}`));
  });
  lines.push("", "## Guardrails");
  SKILL_SPEC.rules.forEach((r) => lines.push(`- ${r}`));
  return lines.join("\n");
}

function runCli(): void {
  const args = process.argv.slice(2);
  if (args.includes("--checklist")) {
    console.log(SKILL_SPEC.checklist.map((item, idx) => `${idx + 1}. [ ] ${item}`).join("\n"));
    return;
  }
  const tplIdx = args.indexOf("--template");
  if (tplIdx !== -1 && args[tplIdx + 1]) {
    const outPath = path.resolve(args[tplIdx + 1]);
    fs.writeFileSync(outPath, JSON.stringify(createInputTemplate(), null, 2) + "\n", "utf8");
    console.log("Wrote template:", outPath);
    return;
  }
  const valIdx = args.indexOf("--validate");
  if (valIdx !== -1 && args[valIdx + 1]) {
    const parsed = JSON.parse(fs.readFileSync(path.resolve(args[valIdx + 1]), "utf8")) as Record<string, unknown>;
    const result = validateSkillInput(parsed);
    console.log(JSON.stringify(result, null, 2));
    if (!result.ready) process.exitCode = 2;
    return;
  }
  console.log(JSON.stringify({
    id: SKILL_SPEC.id,
    slug: SKILL_SPEC.slug,
    title: SKILL_SPEC.title,
    category: SKILL_SPEC.category,
    inputs: SKILL_SPEC.inputsRequired.map((x) => x.field),
  }, null, 2));
}

if (process.argv[1] && process.argv[1].endsWith("skill_runner.ts")) {
  runCli();
}
