#!/usr/bin/env python3
"""Python runner and input validator for vn-soan-bien-ban-hanh-chinh-phap-ly."""

import argparse
import json
import sys
from pathlib import Path
from typing import Any, Dict, List

SKILL_SPEC: Dict[str, Any] = json.loads(r"""{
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
}""")


def build_template() -> Dict[str, str]:
    """Create starter JSON keyed by every required field."""
    return {item["field"]: "" for item in SKILL_SPEC["inputsRequired"]}


def validate_payload(payload: Dict[str, Any]) -> Dict[str, Any]:
    """Validate input JSON against required fields."""
    missing: List[str] = []
    present: List[str] = []
    for item in SKILL_SPEC["inputsRequired"]:
        field = item["field"]
        val = payload.get(field)
        if val is None or (isinstance(val, str) and not val.strip()):
            missing.append(field)
        else:
            present.append(field)
    total = len(SKILL_SPEC["inputsRequired"])
    score = round((len(present) / total) * 100, 1) if total else 100.0
    return {
        "skill": SKILL_SPEC["slug"],
        "ready": len(missing) == 0,
        "readinessPercent": score,
        "presentFields": present,
        "missingFields": missing,
    }


def render_runbook(payload: Dict[str, Any]) -> str:
    """Render structured Markdown runbook from supplied inputs."""
    lines = [
        f"# Runbook: [{SKILL_SPEC['id']}] {SKILL_SPEC['title']}",
        f"- Category: {SKILL_SPEC['category']}",
        "",
        "## Provided Inputs",
    ]
    for item in SKILL_SPEC["inputsRequired"]:
        field = item["field"]
        lines.append(f"- **{field}**: {payload.get(field, '<missing>')}")
    lines.append("")
    lines.append("## Workflow Steps")
    for idx, step in enumerate(SKILL_SPEC["workflowSteps"], start=1):
        lines.append(f"{idx}. **{step['stepTitle']}**")
        for act in step["actions"]:
            lines.append(f"   - {act}")
    lines.append("")
    lines.append("## Checklist")
    for chk in SKILL_SPEC["checklist"]:
        lines.append(f"- [ ] {chk}")
    return "\n".join(lines)


def main() -> int:
    parser = argparse.ArgumentParser(description=f"Runner for {SKILL_SPEC['slug']}")
    parser.add_argument("--info", action="store_true")
    parser.add_argument("--checklist", action="store_true")
    parser.add_argument("--template", metavar="FILE")
    parser.add_argument("--validate", metavar="FILE")
    parser.add_argument("--runbook", metavar="FILE")
    args = parser.parse_args()

    if args.template:
        out_path = Path(args.template)
        out_path.write_text(json.dumps(build_template(), indent=2, ensure_ascii=False) + "\n", encoding="utf-8")
        print(f"Wrote starter input template to {out_path}")
        return 0
    if args.validate:
        data = json.loads(Path(args.validate).read_text(encoding="utf-8"))
        report = validate_payload(data)
        print(json.dumps(report, indent=2, ensure_ascii=False))
        return 0 if report["ready"] else 2
    if args.runbook:
        data = json.loads(Path(args.runbook).read_text(encoding="utf-8"))
        print(render_runbook(data))
        return 0
    if args.checklist:
        for idx, chk in enumerate(SKILL_SPEC["checklist"], start=1):
            print(f"{idx}. [ ] {chk}")
        return 0

    print(json.dumps({
        "id": SKILL_SPEC["id"],
        "slug": SKILL_SPEC["slug"],
        "title": SKILL_SPEC["title"],
        "category": SKILL_SPEC["category"],
        "requiredInputCount": len(SKILL_SPEC["inputsRequired"]),
        "workflowStepCount": len(SKILL_SPEC["workflowSteps"]),
    }, indent=2, ensure_ascii=False))
    return 0


if __name__ == "__main__":
    sys.exit(main())
