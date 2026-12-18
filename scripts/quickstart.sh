#!/usr/bin/env bash
set -euo pipefail

SKILL_ID="502"
SKILL_SLUG="vn-soan-bien-ban-hanh-chinh-phap-ly"
REPO_URL="https://github.com/vbc-official/vn-soan-bien-ban-hanh-chinh-phap-ly.git"
SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"

show_help() {
  cat <<EOF
Usage: bash scripts/quickstart.sh [--info | --inputs | --checklist | --template FILE | --validate FILE | --install DIR]
Skill: [${SKILL_ID}] ${SKILL_SLUG}
EOF
}

show_info() {
  printf 'Skill ID: %s\n' "${SKILL_ID}"
  printf 'Slug:     %s\n' "${SKILL_SLUG}"
  printf 'Repo:     %s\n' "${REPO_URL}"
}

show_inputs() {
  printf 'Required inputs for %s:\n' "${SKILL_SLUG}"
  printf '  - %s: %s\n' "Loại biên bản" "Biên bản họp, Biên bản làm việc, Biên bản bàn giao hoặc Biên bản vi phạm/kiểm tra."
  printf '  - %s: %s\n' "Thời gian và địa điểm" "Giờ bắt đầu, giờ kết thúc, ngày tháng năm và địa chỉ cụ thể."
  printf '  - %s: %s\n' "Thành phần tham dự" "Họ tên, chức vụ, đơn vị công tác của chủ tọa, thư ký và các bên liên quan."
  printf '  - %s: %s\n' "Nội dung & Kết luận" "Các nội dung trao đổi, ý kiến bảo lưu (nếu có) và quyết nghị/kết luận cuối cùng."
}

show_checklist() {
  printf 'Verification checklist for %s:\n' "${SKILL_SLUG}"
  printf '%s\n' "1. [ ] Biên bản hoàn chỉnh chuẩn thể thức NĐ 30/2020/NĐ-CP"
  printf '%s\n' "2. [ ] Đầy đủ thời gian bắt đầu/kết thúc, thành phần, kết luận và chữ ký xác nhận"
}

MODE="${1:---info}"
case "${MODE}" in
  --help|-h) show_help ;;
  --info) show_info ;;
  --inputs) show_inputs ;;
  --checklist) show_checklist ;;
  --template)
    OUT_FILE="${2:-input-template.json}"
    if command -v python >/dev/null 2>&1; then python "${SCRIPT_DIR}/run_skill.py" --template "${OUT_FILE}"; else node "${SCRIPT_DIR}/validate_skill.js" --template "${OUT_FILE}"; fi
    ;;
  --validate)
    IN_FILE="${2:?Missing input JSON file path}"
    if command -v python >/dev/null 2>&1; then python "${SCRIPT_DIR}/run_skill.py" --validate "${IN_FILE}"; else node "${SCRIPT_DIR}/validate_skill.js" --validate "${IN_FILE}"; fi
    ;;
  --install)
    TARGET_DIR="${2:-.agents/skills/${SKILL_SLUG}}"
    git clone "${REPO_URL}" "${TARGET_DIR}"
    ;;
  *)
    show_help
    exit 1
    ;;
esac
