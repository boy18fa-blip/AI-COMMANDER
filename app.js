
function createPlan() {
  const task = document.getElementById("task").value.trim();
  const mode = document.getElementById("mode").value;

  const providers = Array.from(
    document.querySelectorAll(
      'input[type="checkbox"]:checked'
    )
  ).map(item => item.value);

  const result = document.getElementById("result");

  if (!task) {
    result.textContent = "Vui lòng nhập nhiệm vụ trước!";
    return;
  }

  if (providers.length === 0) {
    result.textContent = "Vui lòng chọn ít nhất một AI!";
    return;
  }

  result.textContent =
    "AI COMMANDER - KẾ HOẠCH\n\n" +
    "NHIỆM VỤ:\n" + task +
    "\n\nAI ĐƯỢC CHỌN:\n" +
    providers.join(", ") +
    "\n\nCHẾ ĐỘ:\n" + mode +
    "\n\nCÁC BƯỚC:\n" +
    "1. Phân tích nhiệm vụ.\n" +
    "2. Chia nhỏ công việc.\n" +
    "3. Phân công công cụ AI.\n" +
    "4. Kiểm tra kết quả.\n" +
    "5. Báo cáo hoàn thành.\n\n" +
    "Lưu ý: Đây là kế hoạch mẫu. " +
    "Chưa kết nối API AI thật.";
}
