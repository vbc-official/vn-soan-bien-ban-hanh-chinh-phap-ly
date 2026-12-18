<#
.SYNOPSIS
PowerShell runner for standalone skill repository vn-soan-bien-ban-hanh-chinh-phap-ly.
#>
[CmdletBinding()]
param(
    [ValidateSet('Info', 'Checklist', 'Template', 'Validate', 'InstallLocal')]
    [string]$Mode = 'Info',
    [string]$Path = '',
    [string]$TargetDir = '.agents/skills/vn-soan-bien-ban-hanh-chinh-phap-ly'
)

$ErrorActionPreference = 'Stop'
$SkillId = '502'
$SkillSlug = 'vn-soan-bien-ban-hanh-chinh-phap-ly'
$RepoUrl = 'https://github.com/vbc-official/vn-soan-bien-ban-hanh-chinh-phap-ly.git'

$RequiredInputs = @(
    @{ Field = 'Loại biên bản'; Detail = 'Biên bản họp, Biên bản làm việc, Biên bản bàn giao hoặc Biên bản vi phạm/kiểm tra.' },
    @{ Field = 'Thời gian và địa điểm'; Detail = 'Giờ bắt đầu, giờ kết thúc, ngày tháng năm và địa chỉ cụ thể.' },
    @{ Field = 'Thành phần tham dự'; Detail = 'Họ tên, chức vụ, đơn vị công tác của chủ tọa, thư ký và các bên liên quan.' },
    @{ Field = 'Nội dung & Kết luận'; Detail = 'Các nội dung trao đổi, ý kiến bảo lưu (nếu có) và quyết nghị/kết luận cuối cùng.' }
)
$Checklist = @(
    'Biên bản hoàn chỉnh chuẩn thể thức NĐ 30/2020/NĐ-CP',
    'Đầy đủ thời gian bắt đầu/kết thúc, thành phần, kết luận và chữ ký xác nhận'
)

switch ($Mode) {
    'Info' {
        [PSCustomObject]@{
            Id = $SkillId
            Slug = $SkillSlug
            Title = 'Soạn thảo Biên bản Làm việc, Biên bản Họp và Biên bản Bàn giao Chuẩn Thể thức Nhà nước'
            Category = 'Văn bản Hành chính NĐ 30/2020, Hợp đồng & Thủ tục Hành chính'
            RequiredInputs = $RequiredInputs.Count
            ChecklistItems = $Checklist.Count
            CloneCommand = "git clone $RepoUrl $TargetDir"
        } | Format-List
    }
    'Checklist' {
        for ($i = 0; $i -lt $Checklist.Count; $i++) {
            Write-Output ("{0}. [ ] {1}" -f ($i + 1), $Checklist[$i])
        }
    }
    'Template' {
        $outPath = if ($Path) { $Path } else { "$SkillSlug-input.json" }
        $tpl = [ordered]@{}
        foreach ($item in $RequiredInputs) { $tpl[$item.Field] = '' }
        $tpl | ConvertTo-Json -Depth 4 | Set-Content -Path $outPath -Encoding UTF8
        Write-Output "Created template at $outPath"
    }
    'Validate' {
        if (-not $Path -or -not (Test-Path $Path)) { throw "Provide an existing JSON file via -Path." }
        $payload = Get-Content -Path $Path -Raw -Encoding UTF8 | ConvertFrom-Json
        $missing = @()
        $present = @()
        foreach ($item in $RequiredInputs) {
            $f = $item.Field
            $val = $payload.$f
            if ($null -eq $val -or [string]::IsNullOrWhiteSpace([string]$val)) { $missing += $f } else { $present += $f }
        }
        [PSCustomObject]@{ Skill = $SkillSlug; Ready = ($missing.Count -eq 0); Present = $present; Missing = $missing } | ConvertTo-Json -Depth 4
        if ($missing.Count -gt 0) { exit 2 }
    }
    'InstallLocal' {
        git clone $RepoUrl $TargetDir
    }
}
