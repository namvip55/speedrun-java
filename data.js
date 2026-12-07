window.STUDY_DATA = {
  student: {
    name: "Nguyễn Thành Nam",
    role: "Member 3 — Quản lý Điểm & Tính toán GPA",
    studentCode: "SV003",
    msv: "24810310230",
    gitAuthors: ["namcho", "Member 3 - Nguyen Thanh Nam"],
    repoName: "QuanLyDiemSV"
  },

  phases: [
    { id: "overview", code: "Phase 0", shortTitle: "Tổng quan", title: "Phase 0 — Bức tranh tổng thể & 3 Commit của bạn" },
    { id: "service", code: "Phase 1", shortTitle: "ReportService", title: "Phase 1 — Tầng Nghiệp vụ (ReportService & Quy đổi GPA)" },
    { id: "ui", code: "Phase 2", shortTitle: "Swing & CSV", title: "Phase 2 — Swing UI, GradeManager, MainFrame & Xuất CSV" },
    { id: "qa", code: "Phase 3", shortTitle: "22 Vấn đáp", title: "Phase 3 — 22 Câu hỏi Vấn đáp: Tại sao lại viết như vậy?" },
    { id: "scenarios", code: "Phase 4", shortTitle: "8 Sửa code", title: "Phase 4 — 8 Tình huống Sửa code Trực tiếp trên Bàn chấm" },
    { id: "git", code: "Phase 5", shortTitle: "Git & Phòng thi", title: "Phase 5 — Thực chiến Git, Lệnh Thầy Check & Discard Code" },
    { id: "checklist", code: "Phase 6", shortTitle: "Checklist", title: "Phase 6 — Checklist Chốt hạ Trước khi Vào Phòng thi" }
  ],

  overview: {
    commits: [
      {
        hash: "dc88649",
        date: "2026-11-24",
        summary: "Thêm tầng nghiệp vụ ReportService & dữ liệu mẫu grades.txt",
        files: ["src/service/ReportService.java", "data/grades.txt"],
        details: [
          "Tạo ReportService.java (237 dòng): quy đổi điểm hệ 10 sang thang 4 và điểm chữ.",
          "Tính GPA thang 4 có trọng số tín chỉ, ĐTB hệ 10, tổng tín chỉ, xếp loại học lực.",
          "Sinh dữ liệu 3 bảng báo cáo: bảng điểm cá nhân, thống kê môn học, tổng hợp toàn khóa.",
          "Tạo data/grades.txt (29 bản ghi điểm của 8 sinh viên)."
        ]
      },
      {
        hash: "e3c8dfe",
        date: "2026-11-24",
        summary: "Xây dựng giao diện nhập điểm GradePanel & gắn đồng bộ tab vào MainFrame",
        files: ["src/ui/GradePanel.java", "src/ui/MainFrame.java"],
        details: [
          "Tạo GradePanel.java (374 dòng): form nhập điểm với JComboBox (StudentItem, SubjectItem), JTable khóa sửa trực tiếp.",
          "Validate đầu vào 4 bước qua InputValidator, lưu đè (Upsert) qua GradeManager, xóa điểm, xuất CSV có UTF-8 BOM.",
          "Cập nhật MainFrame.java: gắn tab \"Điểm\" và ChangeListener gọi refreshData() khi chuyển tab."
        ]
      },
      {
        hash: "d1c518d",
        date: "2026-12-05",
        summary: "Chuẩn hóa kiểu điểm sang float & nâng cấp xuất CSV trong ReportPanel",
        files: [
          "src/model/Grade.java",
          "src/manager/GradeManager.java",
          "src/util/InputValidator.java",
          "src/service/ReportService.java",
          "src/ui/GradePanel.java",
          "src/ui/ReportPanel.java"
        ],
        details: [
          "Đồng bộ kiểu score từ double sang float xuyên suốt Model -> Manager -> Validator -> Service -> UI.",
          "Bổ sung nút \"Xuất thống kê môn (CSV)\" (exportSubjectStatsToCsv) trong ReportPanel.java.",
          "Overload exportTableToCsv(..., headerRows, footerRows) để file CSV bảng điểm cá nhân có tiêu đề SV ở đầu và Tổng kết GPA/Xếp loại ở cuối.",
          "Dùng Locale.US trong exportTranscriptToCsv() để dấu thập phân luôn là dấu chấm."
        ]
      }
    ],
    layers: [
      { name: "app/Main.java", desc: "Điểm vào chương trình, mở MainFrame", highlight: false },
      { name: "ui/GradePanel + ReportPanel + MainFrame", desc: "Giao diện Swing, Form, JTable, ChangeListener, Xuất CSV", highlight: true },
      { name: "service/ReportService + manager/GradeManager", desc: "Tính GPA, Quy đổi điểm, Xếp loại, Upsert danh sách", highlight: true },
      { name: "model/Grade + util/InputValidator", desc: "Thực thể điểm (float score) & Kiểm tra hợp lệ [0.0..10.0]", highlight: true },
      { name: "storage/FileStorage -> data/*.txt", desc: "Đọc/ghi file text phân cách bằng | (maSV|maMon|score)", highlight: false }
    ],
    speechScript: "Thưa thầy, phần em phụ trách trong nhóm là phân hệ Quản lý Điểm và Tính toán GPA gồm 3 phần chính: (1) Tầng nghiệp vụ ReportService nhận vào 3 manager qua constructor để quy đổi thang điểm 10 sang thang 4 và điểm chữ, tính GPA trọng số tín chỉ, ĐTB hệ 10, xếp loại học lực và sinh dữ liệu 3 bảng báo cáo; (2) Tầng giao diện GradePanel cho phép chọn sinh viên và môn học qua JComboBox, nhập điểm float, validate 4 bước bằng InputValidator, lưu đè Upsert qua GradeManager, xóa điểm, chọn dòng trên JTable đổ ngược lên form và xuất CSV có UTF-8 BOM; (3) Tích hợp & hoàn thiện ở MainFrame (gắn ChangeListener đồng bộ dữ liệu khi chuyển tab) và ReportPanel (chuẩn hóa score sang float và bổ sung xuất CSV bảng điểm cá nhân kèm tổng kết GPA cũng như xuất CSV thống kê môn)."
  },

  servicePhase: {
    diNote: "ReportService giữ 3 tham chiếu final (studentManager, subjectManager, gradeManager) truyền qua Constructor (dòng 14–24). Không tự new bên trong để tách biệt xử lý nghiệp vụ khỏi UI và dễ test độc lập.",
    conversionTable: [
      { range: ">= 8.5f", scale4: "4.0", letter: "A", status: "Đạt" },
      { range: "8.0f – 8.49f (>= 8.0f)", scale4: "3.5", letter: "B+", status: "Đạt" },
      { range: "7.0f – 7.99f (>= 7.0f)", scale4: "3.0", letter: "B", status: "Đạt" },
      { range: "6.5f – 6.99f (>= 6.5f)", scale4: "2.5", letter: "C+", status: "Đạt" },
      { range: "5.5f – 6.49f (>= 5.5f)", scale4: "2.0", letter: "C", status: "Đạt" },
      { range: "5.0f – 5.49f (>= 5.0f)", scale4: "1.5", letter: "D+", status: "Đạt" },
      { range: "4.0f – 4.99f (>= 4.0f)", scale4: "1.0", letter: "D", status: "Đạt" },
      { range: "< 4.0f", scale4: "0.0", letter: "F", status: "Học lại" }
    ],
    sv003Steps: [
      { subject: "INT101", credits: 3, score10: "8.5", scale4: "4.0 (A)", weighted4: "4.0 × 3 = 12.0", weighted10: "8.5 × 3 = 25.5" },
      { subject: "INT102", credits: 3, score10: "9.0", scale4: "4.0 (A)", weighted4: "4.0 × 3 = 12.0", weighted10: "9.0 × 3 = 27.0" },
      { subject: "INT104", credits: 3, score10: "8.2", scale4: "3.5 (B+)", weighted4: "3.5 × 3 = 10.5", weighted10: "8.2 × 3 = 24.6" },
      { subject: "INT105", credits: 4, score10: "8.5", scale4: "4.0 (A)", weighted4: "4.0 × 4 = 16.0", weighted10: "8.5 × 4 = 34.0" }
    ],
    sv003Summary: "Tổng TC = 13 | Tổng điểm hệ 4 = 50.5 -> GPA = 50.5 / 13 = 3.8846... -> làm tròn 3.88 (Xuất sắc) | Tổng điểm hệ 10 = 111.1 -> ĐTB10 = 111.1 / 13 = 8.5461... -> 8.55.",
    classifyTable: [
      { condition: "gpa >= 3.60", rank: "Xuất sắc" },
      { condition: "gpa >= 3.20", rank: "Giỏi" },
      { condition: "gpa >= 2.50", rank: "Khá" },
      { condition: "gpa >= 2.00", rank: "Trung bình" },
      { condition: "gpa >= 1.00", rank: "Yếu" },
      { condition: "< 1.00", rank: "Kém" }
    ],
    guards: [
      "if (studentId == null) return 0.0; — Tránh NullPointerException khi gọi .trim().",
      "if (subject != null) — Nếu môn học bị xóa khỏi subjects.txt nhưng grades.txt còn điểm cũ thì không bị crash khi gọi subject.getCredits().",
      "if (totalCredits == 0) return 0.0; — Tránh chia cho 0 sinh ra NaN trong Java.",
      "Math.round(value * 100.0) / 100.0 — Làm tròn 2 chữ số thập phân. Phải chia cho 100.0 (double) vì chia 100 (int) sẽ mất phần lẻ."
    ],
    reportMethods: [
      {
        name: "getStudentTranscript(String studentId)",
        cols: "7 cột",
        desc: "Mã môn | Tên môn học | Số TC | Điểm hệ 10 | Điểm chữ | Điểm hệ 4 | Kết quả (score10 >= 4.0f ? \"Đạt\" : \"Học lại\")."
      },
      {
        name: "getSubjectStatistics()",
        cols: "5 cột",
        desc: "Duyệt từng Subject, gom các Grade trùng subjectId để đếm Số SV học (count) và tính Điểm TB môn."
      },
      {
        name: "getAllStudentReports()",
        cols: "6 cột",
        desc: "Duyệt từng Student, gọi getTotalCredits, calculateGPA, calculateAverageScore10, classify (nếu totalCredits == 0 gán \"Chưa có điểm\")."
      }
    ]
  },

  uiPhase: {
    gradePanelLayout: [
      "Kế thừa JPanel, bố cục BorderLayout(10, 10).",
      "NORTH (formPanel): dùng GridBagLayout với helper addFormField(...) (nhãn weightx = 0, ô nhập weightx = 1.0 để tự co giãn).",
      "CENTER: JTable trong JScrollPane, ghi đè DefaultTableModel.isCellEditable(...) trả về false để khóa sửa trực tiếp trên ô bảng.",
      "SOUTH (buttonPanel): 4 nút Lưu điểm | Xóa điểm | Làm mới | Xuất file CSV."
    ],
    comboWrapperCode: `private static class StudentItem {
    final String id;
    final String name;

    StudentItem(String id, String name) {
        this.id = id;
        this.name = name;
    }

    @Override
    public String toString() {
        return id + " - " + name;
    }
}`,
    saveSteps: [
      "Kiểm tra selectedStudent == null || selectedSubject == null -> cảnh báo chưa có SV/Môn.",
      "Kiểm tra !InputValidator.isNotEmpty(scoreText) -> báo lỗi ô điểm trống.",
      "Ép kiểu Float.parseFloat(scoreText) trong try-catch NumberFormatException -> bắt lỗi gõ chữ.",
      "Kiểm tra InputValidator.isValidScore(score) (0.0f <= score <= 10.0f) -> bắt lỗi ngoài miền.",
      "Gọi gradeManager.saveGrade(selectedStudent.id, selectedSubject.id, score) -> tự Upsert và ghi file data/grades.txt.",
      "Gọi loadGrades(), xóa trắng scoreField, hiện JOptionPane thông báo thành công."
    ],
    syncPoints: [
      "Table click: ListSelectionListener kiểm tra if (!e.getValueIsAdjusting()) mới gọi fillFormFromTable() để không chạy 2 lần khi nhấn và nhả chuột.",
      "Tab switch (MainFrame.java dòng 28–39): tabbedPane.addChangeListener(...) gọi refreshData() cho GradePanel hoặc ReportPanel khi bấm sang tab đó.",
      "GradePanel.refreshData(): gọi .reload() cho cả 3 manager rồi loadComboBoxes() (lưu lại id đang chọn trước khi removeAllItems()) và loadGrades()."
    ],
    managerPoints: [
      "Defensive copy trong getAllGrades(): return new ArrayList<>(grades); giúp danh sách gốc bên trong không bị sửa/xóa ngoài ý muốn (Encapsulation).",
      "Upsert trong saveGrade(): tìm bằng findGrade(studentId, subjectId). Có rồi thì existing.setScore(score), chưa có thì grades.add(new Grade(...)), sau đó saveGrades().",
      "Parse file trong loadGrades(): dùng line.split(\"\\\\|\", -1). Phải có \\\\ vì | là toán tử OR trong Regex; -1 để không làm rơi trường rỗng cuối dòng."
    ],
    csvPoints: [
      "try-with-resources: try (BufferedWriter writer = new BufferedWriter(new OutputStreamWriter(new FileOutputStream(file), StandardCharsets.UTF_8))) tự đóng luồng an toàn kể cả khi có IOException.",
      "UTF-8 BOM: writer.write(\"\\ufeff\"); ở đầu file giúp Excel trên Windows hiển thị chuẩn tiếng Việt có dấu.",
      "RFC 4180 escapeCsv(): nếu chuỗi chứa dấu phẩy (,), ngoặc kép (\") hoặc xuống dòng thì bọc trong cặp \"...\" và nhân đôi dấu \" bên trong.",
      "ReportPanel.java (commit d1c518d): overload exportTableToCsv(model, defaultName, title) gọi bản 5 tham số (..., null, null); exportTranscriptToCsv() truyền headerRows + footerRows và dùng String.format(Locale.US, \"%.2f\", ...)."
    ]
  },

  qa: [
    {
      id: 1,
      group: "A",
      groupName: "Thuật toán & ReportService",
      question: "Tại sao convertToScale4 và convertToLetterGrade lại khai báo static, còn calculateGPA thì không?",
      quickAnswer: "Hai hàm quy đổi chỉ nhận một con số score10 và áp dụng bảng quy tắc cố định, không đụng tới dữ liệu sinh viên hay danh sách điểm nên đặt static để gọi trực tiếp qua ReportService.convertToScale4(...) không cần tạo đối tượng. Ngược lại, calculateGPA phải đọc dữ liệu từ gradeManager và subjectManager của instance ReportService nên phải là hàm non-static.",
      deepDive: "Nếu ở GradePanel (nơi không giữ instance ReportService) muốn quy đổi điểm chữ, ta gọi thẳng ReportService.convertToLetterGrade(score) rất gọn và không bị trùng lặp logic if-else.",
      codeRef: "ReportService.java: dòng 37–60 vs 65–87"
    },
    {
      id: 2,
      group: "A",
      groupName: "Thuật toán & ReportService",
      question: "Tại sao trong calculateGPA lại phải kiểm tra if (subject != null) và if (totalCredits == 0)?",
      quickAnswer: "Kiểm tra subject != null để phòng trường hợp môn học đã bị xóa khỏi subjects.txt nhưng vẫn còn dòng điểm cũ trong grades.txt, tránh lỗi NullPointerException khi gọi subject.getCredits(). Kiểm tra totalCredits == 0 để tránh phép chia cho 0 khi sinh viên chưa có môn nào (chia double cho 0 trong Java ra NaN).",
      deepDive: "Dù SubjectManager.deleteSubject có thể đã xử lý xóa liên kết, tầng ReportService vẫn tự đặt chốt an toàn để giao diện không bao giờ sập vì dữ liệu text lệch nhau.",
      codeRef: "ReportService.java: dòng 72–83"
    },
    {
      id: 3,
      group: "A",
      groupName: "Thuật toán & ReportService",
      question: "Tại sao chuỗi if trong convertToScale4 và classify lại đi từ cao xuống thấp (8.5f -> 4.0f)? Nếu đảo ngược thì sao?",
      quickAnswer: "Vì mỗi nhánh if dùng return sớm, đi từ ngưỡng cao nhất xuống đảm bảo điểm 9.0 khớp ngay nhánh >= 8.5f rồi thoát. Nếu đảo ngược (đưa if (score10 >= 4.0f) return 1.0; lên đầu), mọi điểm từ 4.0 đến 10.0 đều bị dính nhánh đầu tiên và trả về 1.0 (\"D\").",
      deepDive: "Nếu viết không phụ thuộc thứ tự thì phải chặn cả 2 đầu khoảng (score10 >= 4.0f && score10 < 5.0f), code dài hơn và dễ hở biên.",
      codeRef: "ReportService.java: dòng 38–45, 141–156"
    },
    {
      id: 4,
      group: "A",
      groupName: "Thuật toán & ReportService",
      question: "Điểm 8.45f sẽ rơi vào mức nào trong code hiện tại? Tại sao không dùng switch cho gọn?",
      quickAnswer: "8.45f không >= 8.5f nên rơi xuống nhánh tiếp theo >= 8.0f, cho kết quả 3.5 (\"B+\"), đúng nửa khoảng [8.0, 8.5). Không dùng switch vì switch trong Java không hỗ trợ float/double và không so sánh khoảng giá trị (>=) trực tiếp.",
      deepDive: "Comment trong code ghi ngắn gọn 8.0 - 8.4 nhưng thực tế điều kiện if (score10 >= 8.5f) phủ liên tục không bỏ sót các số như 8.45f hay 8.49f.",
      codeRef: "ReportService.java: dòng 38–39"
    },
    {
      id: 5,
      group: "A",
      groupName: "Thuật toán & ReportService",
      question: "Tại sao cuối hàm calculateGPA lại viết Math.round(gpa * 100.0) / 100.0?",
      quickAnswer: "Để làm tròn GPA đến 2 chữ số thập phân (ví dụ 3.8846... -> 3.88). Phải chia cho 100.0 (số thực double) thay vì 100 (số nguyên int) vì Math.round(double) trả về long; nếu chia cho 100 thì 388 / 100 thành 3 (mất sạch phần thập phân).",
      deepDive: "Kỹ thuật này cũng được dùng nhất quán ở calculateAverageScore10 và getSubjectStatistics.",
      codeRef: "ReportService.java: dòng 86, 112, 202"
    },
    {
      id: 6,
      group: "A",
      groupName: "Thuật toán & ReportService",
      question: "Có lỗ hổng nào trong getTotalCredits hiện tại nếu sinh viên thi trượt môn (điểm < 4.0)?",
      quickAnswer: "Hiện tại getTotalCredits cộng tất cả các môn có điểm trong grades.txt kể cả môn điểm F (< 4.0), nên đúng nghĩa là \"tổng tín chỉ đã học\" hơn là \"tín chỉ tích lũy đạt\". Nếu muốn chỉ tính tín chỉ Đạt, chỉ cần thêm điều kiện grade.getScore() >= 4.0f trước khi cộng credits.",
      deepDive: "Chú ý khi sửa: KHÔNG bỏ môn trượt khỏi calculateGPA vì GPA học kỳ vẫn tính trọng số của cả môn trượt (0.0 × số TC). (Xem Tình huống 2 ở Phase 4).",
      codeRef: "ReportService.java: dòng 121–125"
    },
    {
      id: 7,
      group: "A",
      groupName: "Thuật toán & ReportService",
      question: "Nếu một sinh viên trong file grades.txt có 2 dòng cùng (SV, Môn), code hiện tại xử lý ra sao?",
      quickAnswer: "Trên giao diện GradePanel, GradeManager.saveGrade luôn tìm và ghi đè nếu trùng (maSV, maMon) nên bình thường không trùng. Nhưng nếu sửa file text bên ngoài tạo ra 2 dòng trùng, vòng lặp for trong ReportService sẽ cộng cả 2 lần vào tổng tín chỉ và GPA.",
      deepDive: "Ràng buộc duy nhất (studentId, subjectId) đang được đảm bảo ở tầng GradeManager.saveGrade().",
      codeRef: "GradeManager.java: 53–59 & ReportService.java: 70–79"
    },
    {
      id: 8,
      group: "B",
      groupName: "Kiểu float & Commit d1c518d",
      question: "Tại sao ở commit d1c518d em chuyển score sang float, nhưng calculateGPA và convertToScale4 vẫn trả về double?",
      quickAnswer: "Điểm từng môn chỉ cần 1–2 chữ số thập phân trên thang 0.0–10.0 nên dùng float gọn và tiết kiệm hơn. Còn calculateGPA và calculateAverageScore10 tính trung bình cộng dồn nhiều môn và dùng Math.round(double), giữ double cho độ chính xác cao hơn và khớp với Double.parseDouble ở ReportPanel.",
      deepDive: "Phân tách rõ giữa dữ liệu đầu vào lưu trữ (float) và kết quả tính toán thống kê tổng hợp (double).",
      codeRef: "Grade.java: 6 & ReportService.java: 37, 65, 92"
    },
    {
      id: 9,
      group: "B",
      groupName: "Kiểu float & Commit d1c518d",
      question: "Tại sao trong ReportService.java phải viết 8.5f, 4.0f có chữ f ở cuối?",
      quickAnswer: "Trong Java, số thập phân mặc định như 8.5 có kiểu double. Nếu viết score10 >= 8.5, Java ép score10 (float) lên double rồi mới so sánh, có thể gây sai số biểu diễn nhị phân ở các mốc biên. Thêm chữ f giúp so sánh trực tiếp cùng kiểu float.",
      deepDive: "Ví dụ thực tế: (double) 8.4f trong hệ nhị phân là 8.399999618530273... Dùng hậu tố f đảm bảo nhất quán kiểu float toàn file.",
      codeRef: "ReportService.java: dòng 38–44, 171"
    },
    {
      id: 10,
      group: "B",
      groupName: "Kiểu float & Commit d1c518d",
      question: "Phát hiện điểm chưa đồng nhất giữa ReportPanel và ReportService về Locale khi String.format?",
      quickAnswer: "Ở ReportPanel.exportTranscriptToCsv (commit d1c518d), em đã truyền Locale.US vào String.format(Locale.US, \"%.2f\", gpa) để dấu thập phân luôn là dấu chấm (.), không bị dấu phẩy (,) làm vỡ cột CSV trên Windows đặt vùng Việt Nam. Nhưng trong ReportService.java (dòng 177, 209, 229, 230) vẫn viết String.format(\"%.2f\", ...) chưa truyền Locale.US.",
      deepDive: "Hệ quả cực hay để ghi điểm trước thầy: nếu máy chấm đặt Locale Việt Nam, Double.parseDouble(\"3,88\") khi bấm nút Sắp xếp theo GPA ở ReportPanel sẽ ném NumberFormatException (đã bị catch nuốt mất nên bấm Sắp xếp không chạy!). (Xem Tình huống 3 ở Phase 4).",
      codeRef: "ReportPanel.java: 265, 300–301 & ReportService.java: 177, 209, 229–230"
    },
    {
      id: 11,
      group: "B",
      groupName: "Kiểu float & Commit d1c518d",
      question: "Tại sao khi mở rộng xuất CSV ở ReportPanel.java lại dùng kỹ thuật Overload hàm exportTableToCsv?",
      quickAnswer: "Để giữ nguyên chữ ký hàm 3 tham số cho các nút xuất Bảng tổng hợp và Thống kê môn, trong khi nút xuất Bảng điểm cá nhân có thể truyền thêm headerRows và footerRows mà không phải copy-paste lặp lại code JFileChooser và ghi file.",
      deepDive: "Bản 3 tham số chỉ gọi đúng 1 dòng: exportTableToCsv(model, defaultName, title, null, null);",
      codeRef: "ReportPanel.java: dòng 316–321"
    },
    {
      id: 12,
      group: "C",
      groupName: "Swing UI & GradePanel",
      question: "Tại sao phải tạo 2 inner class StudentItem và SubjectItem cho JComboBox thay vì nhét String luôn?",
      quickAnswer: "Trên giao diện cần hiện chuỗi thân thiện \"SV003 - Nguyễn Thành Nam\", nhưng khi lưu grades.txt chỉ cần mã \"SV003\". Bọc thành object StudentItem(id, name) và override toString() giúp JComboBox tự hiển thị đẹp mà code xử lý vẫn lấy thẳng selectedStudent.id sạch sẽ, không lo cắt chuỗi bị lỗi nếu tên có dấu gạch ngang.",
      deepDive: "Cả 2 class đều khai báo private static class để không giữ tham chiếu ngầm (implicit reference) tới outer class GradePanel.",
      codeRef: "GradePanel.java: dòng 46–74, 247"
    },
    {
      id: 13,
      group: "C",
      groupName: "Swing UI & GradePanel",
      question: "Tại sao phải override isCellEditable của DefaultTableModel trả về false?",
      quickAnswer: "Mặc định DefaultTableModel cho phép nhấp đúp sửa trực tiếp từng ô trên JTable. Nếu không khóa lại, người dùng sửa số trên bảng nhưng không qua bước validate và không lưu xuống GradeManager/file text, gây lệch giữa giao diện và file dữ liệu.",
      deepDive: "Muốn sửa điểm, người dùng click dòng để dữ liệu tự đổ lên form rồi bấm nút \"Lưu điểm\".",
      codeRef: "GradePanel.java: dòng 98–101"
    },
    {
      id: 14,
      group: "C",
      groupName: "Swing UI & GradePanel",
      question: "Tại sao trong ListSelectionListener của bảng lại kiểm tra if (!e.getValueIsAdjusting())?",
      quickAnswer: "Khi click chuột vào 1 dòng JTable, Swing phát ra ít nhất 2 sự kiện: lúc nhấn chuột (getValueIsAdjusting() == true) và lúc nhả chuột (false). Kiểm tra !e.getValueIsAdjusting() giúp fillFormFromTable() chỉ chạy 1 lần duy nhất khi thao tác chọn đã hoàn tất.",
      deepDive: "Tránh gọi đổ dữ liệu dư thừa khi nhấn giữ hoặc kéo rê chuột qua nhiều dòng.",
      codeRef: "GradePanel.java: dòng 126–130"
    },
    {
      id: 15,
      group: "C",
      groupName: "Swing UI & GradePanel",
      question: "Trong loadComboBoxes(), tại sao phải lưu currentStudent và currentSubject trước khi removeAllItems()?",
      quickAnswer: "Khi bấm Làm mới hoặc chuyển tab, removeAllItems() xóa toàn bộ item và reset JComboBox về phần tử đầu tiên. Lưu lại id đang chọn trước đó rồi chọn lại sau khi nạp xong giúp giữ nguyên trạng thái người dùng đang thao tác dở.",
      deepDive: "Nếu sinh viên đó vừa bị xóa bên tab 1 thì vòng for tìm lại không thấy, ComboBox tự động chọn phần tử đầu một cách an toàn.",
      codeRef: "GradePanel.java: dòng 157–186"
    },
    {
      id: 16,
      group: "C",
      groupName: "Swing UI & GradePanel",
      question: "Tại sao khi xuất CSV phải ghi ký tự \\ufeff và có hàm escapeCsv()?",
      quickAnswer: "\\ufeff là ký tự UTF-8 BOM giúp Microsoft Excel trên Windows tự nhận ra file mã hóa UTF-8 để hiển thị đúng tiếng Việt có dấu, không lỗi font. Còn escapeCsv() bọc ngoặc kép \" cho các ô chứa dấu phẩy (,), ngoặc kép (\") hoặc xuống dòng để không bị lệch cột.",
      deepDive: "Ví dụ tên môn \"Toán, Lý\": nếu không có escapeCsv(), dấu phẩy bên trong sẽ khiến Excel tách thành 2 cột.",
      codeRef: "GradePanel.java: dòng 331–332, 365–373"
    },
    {
      id: 17,
      group: "C",
      groupName: "Swing UI & GradePanel",
      question: "Khối try (BufferedWriter writer = ...) trong exportToCsv() có ý nghĩa gì?",
      quickAnswer: "Là cú pháp try-with-resources (từ Java 7). Nó đảm bảo BufferedWriter và các stream bên dưới tự động được close() và flush() khi thoát khỏi khối try, kể cả khi gặp IOException, tránh rò rỉ tài nguyên và bị Windows khóa file.",
      deepDive: "Mọi class triển khai AutoCloseable đều dùng được trong try-with-resources, thay thế cho khối finally dài dòng.",
      codeRef: "GradePanel.java: dòng 329–330"
    },
    {
      id: 18,
      group: "C",
      groupName: "Swing UI & GradePanel",
      question: "Nếu ô điểm nhập \"8.5abc\", \"-1\" hoặc \"11\", code ở GradePanel.saveGrade() bắt theo thứ tự nào?",
      quickAnswer: "Kiểm tra theo 4 bước từ thô đến tinh: (1) Đã chọn SV & Môn chưa -> (2) Có rỗng không (InputValidator.isNotEmpty) -> (3) Có ép sang số thực được không (Float.parseFloat bắt NumberFormatException) -> (4) Có thuộc [0.0, 10.0] không (InputValidator.isValidScore). Vậy \"8.5abc\" dừng ở bước 3, còn \"-1\" và \"11\" dừng ở bước 4.",
      deepDive: "Mỗi bước sai đều dùng early return để code phẳng, dễ đọc và không lồng if-else nhiều tầng.",
      codeRef: "GradePanel.java: dòng 215–244"
    },
    {
      id: 19,
      group: "D",
      groupName: "Kiến trúc, GradeManager & MainFrame",
      question: "Tại sao GradeManager.getAllGrades() lại return new ArrayList<>(grades); thay vì return grades;?",
      quickAnswer: "Đây là kỹ thuật defensive copy (sao chép phòng thủ): trả về một bản sao danh sách mới để code bên ngoài (như ReportService hay UI) nếu có vô tình xóa/sắp xếp trên list nhận được thì danh sách gốc grades bên trong GradeManager vẫn nguyên vẹn.",
      deepDive: "Đây là câu kinh điển kiểm tra kiến thức về tính Đóng gói (Encapsulation) trong Lập trình Hướng đối tượng.",
      codeRef: "GradeManager.java: dòng 25–27"
    },
    {
      id: 20,
      group: "D",
      groupName: "Kiến trúc, GradeManager & MainFrame",
      question: "Trong GradeManager.loadGrades(), tại sao phải viết line.split(\"\\\\|\", -1)? Thiếu \\\\ hoặc -1 thì sao?",
      quickAnswer: "String.split() nhận vào một Regex, mà dấu | trong Regex nghĩa là phép HOẶC (OR) nên phải escape thành \\\\| mới tách đúng theo ký tự gạch đứng. Tham số -1 đảm bảo giữ nguyên các trường rỗng ở cuối chuỗi thay vì cắt bỏ.",
      deepDive: "Nếu quên escape mà viết line.split(\"|\"), Java sẽ hiểu là tách giữa mọi ký tự — biến chuỗi thành từng chữ cái rời nhau!",
      codeRef: "GradeManager.java: dòng 96"
    },
    {
      id: 21,
      group: "D",
      groupName: "Kiến trúc, GradeManager & MainFrame",
      question: "Chức năng thêm điểm và sửa điểm ở tab Điểm dùng chung nút \"Lưu điểm\" hoạt động theo cơ chế nào?",
      quickAnswer: "Dùng cơ chế Upsert (Update or Insert) trong GradeManager.saveGrade(studentId, subjectId, score): gọi findGrade tìm cặp (maSV, maMon); nếu có rồi thì existing.setScore(score) (cập nhật), chưa có thì grades.add(new Grade(...)) (thêm mới), rồi lưu lại file grades.txt.",
      deepDive: "Vì tại một thời điểm mỗi sinh viên chỉ có 1 điểm tổng kết cho 1 môn, cơ chế này chống trùng lặp bản ghi và rút gọn thao tác cho người dùng.",
      codeRef: "GradeManager.java: 51–62 & GradePanel.java: 246–247"
    },
    {
      id: 22,
      group: "D",
      groupName: "Kiến trúc, GradeManager & MainFrame",
      question: "Khi thêm một sinh viên mới ở tab 1 rồi bấm sang tab Điểm (tab 3), làm sao ComboBox sinh viên tự có tên người mới?",
      quickAnswer: "Trong MainFrame.java, em gắn ChangeListener vào JTabbedPane. Mỗi khi bấm chuyển tab, listener kiểm tra tab mới là panel nào rồi gọi panel.refreshData(). Ở GradePanel.refreshData(), cả 3 manager đều gọi .reload() đọc lại dữ liệu mới từ file text rồi nạp lại ComboBox và JTable.",
      deepDive: "Vì mỗi panel tự khởi tạo instance Manager riêng, việc .reload() đồng bộ qua file khi chuyển tab là bắt buộc.",
      codeRef: "MainFrame.java: 28–39 & GradePanel.java: 136–142"
    }
  ],

  scenarios: [
    {
      id: 1,
      level: "Dễ",
      levelType: "success",
      title: "Đổi ngưỡng điểm A lên 9.0 và siết chuẩn \"Xuất sắc\" không có môn F",
      prompt: "Thầy nói: \"Trường mới đổi quy chế: điểm A phải từ 9.0 trở lên (8.5 đến dưới 9.0 là B+), đồng thời sinh viên đạt loại Xuất sắc ngoài GPA >= 3.60 thì không được có môn nào bị điểm F (< 4.0). Em sửa lại cho thầy.\"",
      files: ["src/service/ReportService.java"],
      hints: [
        "Trong convertToScale4(float) và convertToLetterGrade(float): đổi mốc 8.5f thành 9.0f.",
        "Viết thêm hàm overload classify(String studentId, double gpa) (giữ bản classify(double gpa) cũ để không vỡ chỗ khác), kiểm tra hasFailedSubject(studentId) nếu true thì hạ \"Xuất sắc\" xuống \"Giỏi\"."
      ],
      solution: `// 1. Trong convertToScale4 & convertToLetterGrade:
if (score10 >= 9.0f) return 4.0; // và "A"
if (score10 >= 8.0f) return 3.5; // và "B+"

// 2. Bổ sung overload trong ReportService:
public String classify(String studentId, double gpa) {
    String baseRank = classify(gpa);
    if ("Xuất sắc".equals(baseRank) && hasFailedSubject(studentId)) {
        return "Giỏi";
    }
    return baseRank;
}

private boolean hasFailedSubject(String studentId) {
    if (studentId == null) return false;
    for (Grade grade : gradeManager.getAllGrades()) {
        if (grade.getStudentId().equalsIgnoreCase(studentId.trim())
                && grade.getScore() < 4.0f) {
            return true;
        }
    }
    return false;
}`,
      testNote: "Khi đổi 8.5 -> 9.0, nhớ rằng SV003 (8.5, 9.0, 8.2, 8.5) sẽ đổi GPA từ 3.88 xuống 3.50."
    },
    {
      id: 2,
      level: "Dễ",
      levelType: "success",
      title: "Chỉ tính tín chỉ tích lũy cho các môn Đạt (score >= 4.0f)",
      prompt: "Thầy chỉ vào getTotalCredits(String studentId) và hỏi: \"Sinh viên rớt môn (< 4.0) mà em vẫn cộng tín chỉ vào Tổng tín chỉ tích lũy à? Em sửa lại chỉ cộng môn Đạt thôi.\"",
      files: ["src/service/ReportService.java (dòng 115–129)"],
      hints: [
        "Trong vòng for của getTotalCredits, kiểm tra thêm grade.getScore() >= 4.0f.",
        "TUYỆT ĐỐI không sửa điều kiện này vào calculateGPA vì GPA vẫn phải chia cho cả tín chỉ môn trượt (điểm 0.0)."
      ],
      solution: `public int getTotalCredits(String studentId) {
    if (studentId == null) return 0;
    int totalCredits = 0;

    for (Grade grade : gradeManager.getAllGrades()) {
        if (grade.getStudentId().equalsIgnoreCase(studentId.trim())
                && grade.getScore() >= 4.0f) {
            Subject subject = subjectManager.findById(grade.getSubjectId());
            if (subject != null) {
                totalCredits += subject.getCredits();
            }
        }
    }

    return totalCredits;
}`,
      testNote: "Nếu SV003 thêm 1 môn 2 TC điểm 3.0 -> Tổng tín chỉ tích lũy giữ nguyên 13, còn GPA tụt xuống (chia cho 15)."
    },
    {
      id: 3,
      level: "Trung bình",
      levelType: "warn",
      title: "Sửa lỗi tiềm ẩn Locale trong ReportService làm hỏng sort GPA & CSV",
      prompt: "Thầy hỏi: \"Sao trong ReportPanel.exportTranscriptToCsv() em dùng Locale.US, còn ReportService lại viết String.format(\"%.2f\", ...)? Máy đặt vùng Việt Nam thì sao?\"",
      files: ["src/service/ReportService.java (dòng 177, 179, 209, 229, 230)"],
      hints: [
        "Trên máy đặt Locale Việt Nam (vi-VN), String.format(\"%.2f\", 3.88) ra \"3,88\" -> sortAllSummariesByGpa() ở ReportPanel gọi Double.parseDouble(\"3,88\") ném NumberFormatException!",
        "Import java.util.Locale và thay toàn bộ String.format(...) trong ReportService thành String.format(Locale.US, ...)."
      ],
      solution: `import java.util.Locale;

// Thay ở getStudentTranscript, getSubjectStatistics, getAllStudentReports:
String.format(Locale.US, "%.1f", score10)
String.format(Locale.US, "%.2f", score4)
String.format(Locale.US, "%.2f", avgScore)
String.format(Locale.US, "%.2f", gpa)
String.format(Locale.US, "%.2f", avg10)`,
      testNote: "Bấm nút \"Sắp xếp theo GPA giảm dần\" ở tab Báo cáo để kiểm chứng không bị lỗi parse số thực."
    },
    {
      id: 4,
      level: "Trung bình",
      levelType: "warn",
      title: "Hỏi xác nhận trước khi ghi đè điểm cũ trong GradePanel",
      prompt: "Thầy nhập trùng SV003 + INT101 thấy ghi đè luôn: \"Lỡ bấm nhầm sinh viên thì mất điểm cũ sao? Nếu đã có điểm rồi thì hiện hộp thoại hỏi có ghi đè không.\"",
      files: ["src/ui/GradePanel.java (hàm saveGrade, quanh dòng 246)"],
      hints: [
        "Gọi gradeManager.findGrade(selectedStudent.id, selectedSubject.id) trước khi gọi saveGrade.",
        "Nếu kết quả != null -> dùng JOptionPane.showConfirmDialog(..., JOptionPane.YES_NO_OPTION) hỏi xác nhận."
      ],
      solution: `Grade existing = gradeManager.findGrade(selectedStudent.id, selectedSubject.id);
if (existing != null) {
    int confirm = JOptionPane.showConfirmDialog(this,
            String.format("Sinh viên %s đã có điểm %.2f ở môn %s.\\nBạn có muốn ghi đè thành %.2f?",
                    selectedStudent.id, existing.getScore(), selectedSubject.id, score),
            "Xác nhận cập nhật điểm",
            JOptionPane.YES_NO_OPTION);
    if (confirm != JOptionPane.YES_OPTION) {
        return;
    }
}
gradeManager.saveGrade(selectedStudent.id, selectedSubject.id, score);`,
      testNote: "Thử lưu trùng cặp SV003 - INT101 và bấm No -> điểm cũ 8.5 phải giữ nguyên."
    },
    {
      id: 5,
      level: "Trung bình",
      levelType: "warn",
      title: "Thêm ô tìm kiếm nhanh trên bảng điểm của GradePanel",
      prompt: "\"Danh sách hàng trăm dòng điểm, bây giờ gõ mã hoặc tên sinh viên vào ô tìm kiếm ở tab Điểm là bảng lọc ngay những dòng khớp thì thêm ở đâu?\"",
      files: ["src/ui/GradePanel.java"],
      hints: [
        "Thêm JTextField searchField và đặt vào formPanel hoặc thanh tìm kiếm phía trên bảng.",
        "Mở rộng loadGrades() thành loadGrades(String keyword) (bản không tham số gọi loadGrades(\"\")).",
        "Gắn DocumentListener vào searchField để mỗi lần gõ ký tự tự động gọi loadGrades(searchField.getText())."
      ],
      solution: `private void loadGrades(String keyword) {
    tableModel.setRowCount(0);
    String kw = keyword == null ? "" : keyword.trim().toLowerCase();

    for (Grade grade : gradeManager.getAllGrades()) {
        Student s = studentManager.findById(grade.getStudentId());
        Subject sub = subjectManager.findById(grade.getSubjectId());
        String studentName = s != null ? s.getFullName() : "Không xác định";
        String subjectName = sub != null ? sub.getSubjectName() : "Không xác định";

        if (!kw.isEmpty()
                && !grade.getStudentId().toLowerCase().contains(kw)
                && !studentName.toLowerCase().contains(kw)
                && !grade.getSubjectId().toLowerCase().contains(kw)
                && !subjectName.toLowerCase().contains(kw)) {
            continue;
        }
        // tableModel.addRow(...)
    }
}`,
      testNote: "Gõ \"Nam\" hoặc \"INT101\" -> JTable lập tức lọc đúng các dòng khớp không phân biệt hoa thường."
    },
    {
      id: 6,
      level: "Khá",
      levelType: "danger",
      title: "Bổ sung cột \"Điểm cao nhất\" và \"Tỷ lệ Đạt (%)\" vào thống kê môn học",
      prompt: "\"Bảng thống kê môn hiện mới có Số SV học và Điểm TB môn. Em thêm cho thầy 2 cột nữa: Điểm cao nhất của môn và Tỷ lệ % sinh viên Đạt (>= 4.0).\"",
      files: ["src/service/ReportService.java (getSubjectStatistics)", "src/ui/ReportPanel.java (subjectStatsTableModel)"],
      hints: [
        "Trong vòng lặp mỗi Subject, thêm biến float maxScore = 0.0f; và int passCount = 0;.",
        "Cập nhật maxScore khi count == 0 || grade.getScore() > maxScore; tăng passCount khi grade.getScore() >= 4.0f.",
        "Tính passRate = count == 0 ? 0.0 : (passCount * 100.0) / count; và thêm 2 tiêu đề cột tương ứng bên ReportPanel."
      ],
      solution: `float maxScore = 0.0f;
int passCount = 0;
// Trong vòng lặp grade khớp môn:
if (count == 0 || grade.getScore() > maxScore) {
    maxScore = grade.getScore();
}
if (grade.getScore() >= 4.0f) {
    passCount++;
}
// Sau vòng lặp:
double passRate = count == 0 ? 0.0 : (passCount * 100.0) / count;
result.add(new String[] {
    sub.getSubjectId(), sub.getSubjectName(),
    String.valueOf(sub.getCredits()), String.valueOf(count),
    String.format(Locale.US, "%.2f", avgScore),
    String.format(Locale.US, "%.1f", maxScore),
    String.format(Locale.US, "%.1f%%", passRate)
});`,
      testNote: "Nhớ thêm đúng 2 tên cột vào subjectStatsTableModel ở ReportPanel.java để không lệch cột."
    },
    {
      id: 7,
      level: "Khá",
      levelType: "danger",
      title: "Hiển thị thêm cột \"Điểm chữ\" và \"Kết quả\" ngay trên bảng GradePanel",
      prompt: "\"Ở tab Điểm, nhập xong điểm là thầy muốn thấy luôn điểm chữ (A, B+...) và Đạt/Học lại ngay trên bảng mà không phải qua tab Báo cáo.\"",
      files: ["src/ui/GradePanel.java"],
      hints: [
        "KHÔNG viết lại if-else quy đổi điểm ở GradePanel -> tái sử dụng ReportService.convertToLetterGrade(grade.getScore()).",
        "Thêm 2 cột \"Điểm chữ\", \"Kết quả\" vào cuối tableModel (chỉ số 6 và 7) để các cột cũ 0, 2, 5 trong fillFormFromTable() không bị lệch."
      ],
      solution: `// 1. Tiêu đề cột tableModel thêm "Điểm chữ", "Kết quả"
// 2. Trong loadGrades():
String letter = service.ReportService.convertToLetterGrade(grade.getScore());
String status = grade.getScore() >= 4.0f ? "Đạt" : "Học lại";
tableModel.addRow(new Object[] {
    grade.getStudentId(), studentName,
    grade.getSubjectId(), subjectName,
    credits, grade.getScore(),
    letter, status
});`,
      testNote: "Kiểm tra lại click chọn dòng trên JTable xem fillFormFromTable() vẫn điền đúng ô điểm (cột 5)."
    },
    {
      id: 8,
      level: "Khá",
      levelType: "danger",
      title: "Hỗ trợ nhập dấu phẩy kiểu Việt (8,5) & tự làm tròn 1 chữ số thập phân",
      prompt: "\"Người dùng Việt hay gõ dấu phẩy 8,5 rồi bị lỗi. Cho phép nhận dấu phẩy, làm tròn 1 chữ số thập phân trước khi lưu.\"",
      files: ["src/ui/GradePanel.java (saveGrade)", "src/util/InputValidator.java (nếu tách helper)"],
      hints: [
        "Chuẩn hóa chuỗi trước khi Float.parseFloat: scoreField.getText().trim().replace(',', '.').",
        "Sau InputValidator.isValidScore(score), làm tròn: score = Math.round(score * 10.0f) / 10.0f;.",
        "Bẫy: \"8,5,2\" sau khi replace thành \"8.5.2\" vẫn bị Float.parseFloat bắt NumberFormatException an toàn!"
      ],
      solution: `String rawText = scoreField.getText().trim().replace(',', '.');
if (!InputValidator.isNotEmpty(rawText)) {
    // báo lỗi trống
    return;
}
float score;
try {
    score = Float.parseFloat(rawText);
} catch (NumberFormatException ex) {
    // báo lỗi định dạng
    return;
}
if (!InputValidator.isValidScore(score)) {
    // báo lỗi [0.0, 10.0]
    return;
}
score = Math.round(score * 10.0f) / 10.0f;`,
      testNote: "Thử nhập 9,99 -> làm tròn thành 10.0 vẫn hợp lệ trong [0.0, 10.0]."
    }
  ],

  gitPhase: {
    groupFormat: "4 thành viên trong nhóm sẽ chấm chung trên 1 laptop (tại nhánh main đã merge đủ tính năng của cả 4 người, trừ khi thầy yêu cầu xem riêng nhánh cũ của từng người).",
    dualNamesWhy: "Khi chạy git shortlog -sn --all thấy mỗi người có 2 tên (ví dụ: namcho và Member 3 - Nguyen Thanh Nam, hay PhanDat2406 và Dat Phan) là vì: 1 tên lấy từ git config user.name lúc commit dưới máy local, còn 1 tên khác lấy từ tài khoản GitHub khi bấm Merge Pull Request hoặc chỉnh sửa trên web GitHub.",
    prepCommands: [
      {
        title: "1. Đứng ở main và kéo code mới nhất của cả 4 người về",
        cmd: "git checkout main\ngit pull origin main",
        note: "Nếu đang lỡ ở nhánh khác hoặc báo behind 6 commits, chạy 2 lệnh này để gộp code mới nhất."
      },
      {
        title: "2. XÓA TOKEN bí mật khỏi URL remote trước khi chiếu màn hình (RẤT QUAN TRỌNG)",
        cmd: "git remote set-url origin https://github.com/PhanDat2406/javaProject.git",
        note: "Nếu thầy gõ git config --list hoặc git remote -v mà URL còn dính ghp_... sẽ bị lộ PAT. Chạy lệnh trên để làm sạch trước giờ thi."
      }
    ],
    teacherCommands: [
      {
        title: "Xem đồ thị nhánh & lịch sử toàn nhóm",
        cmd: "git log --oneline --graph --all --decorate",
        note: "Nếu màn hình hiện dấu : ở cuối (trình xem less) thì bấm phím Q để thoát ra lại dấu nhắc lệnh."
      },
      {
        title: "Thống kê số commit theo từng thành viên",
        cmd: "git shortlog -sn --all",
        note: "Chứng minh phân chia công việc đều giữa 4 thành viên."
      },
      {
        title: "Lọc riêng các commit của Nam & file đã chạm vào",
        cmd: "git log --author=\"namcho\" --stat",
        note: "Hiện đúng 3 commit của Nam (dc88649, e3c8dfe, d1c518d) cùng tên file và số dòng thêm/bớt."
      },
      {
        title: "Soi chi tiết code từng commit của Nam",
        cmd: "git show dc88649 --stat\ngit show e3c8dfe --stat\ngit show d1c518d --stat",
        note: "Bỏ --stat nếu thầy muốn xem từng dòng diff (+/-) cụ thể bên trong commit đó."
      },
      {
        title: "Kiểm tra danh sách nhánh & trạng thái sạch sẽ",
        cmd: "git branch -a\ngit status",
        note: "Đầu buổi thi git status phải sạch (nothing to commit, working tree clean)."
      }
    ],
    discardFlow: [
      "Bước 1: Đứng tại nhánh main (nhánh chứa full code 4 người để demo chung).",
      "Bước 2: Mở VS Code sửa code theo đề bài thầy yêu cầu -> lưu file -> biên dịch & chạy lại để thầy nghiệm thu.",
      "Bước 3: Sau khi thầy chấm xong lượt của mình (để trả lại code nguyên bản cho bạn tiếp theo chấm), mở Git Bash gõ:",
      "Lưu ý: git checkout -- BẮT BUỘC phải có dấu chấm (.) hoặc tên file ở sau; nếu gõ thiếu dấu chấm nó chỉ báo trạng thái nhánh chứ KHÔNG hủy thay đổi!"
    ],
    discardCommands: `git restore .
# Hoặc cách cũ tương đương:
git checkout -- .
# Nếu lúc sửa có tạo thêm file .java hoặc .class rác mới chưa từng track:
git clean -fd
# Kiểm tra lại cho chắc chắn sạch sẽ:
git status`
  },

  checklist: [
    { id: "c1", title: "Thuộc kịch bản nói 2 phút (Phase 0)", desc: "Nêu trôi chảy 3 phần: ReportService, GradePanel, MainFrame + ReportPanel (CSV & float)." },
    { id: "c2", title: "Nhớ chính xác 3 commit của bản thân", desc: "dc88649 (ReportService + grades.txt), e3c8dfe (GradePanel + MainFrame), d1c518d (float + CSV ReportPanel)." },
    { id: "c3", title: "Thuộc bảng quy đổi hệ 10 -> hệ 4 & điểm chữ", desc: "8.5(4.0/A), 8.0(3.5/B+), 7.0(3.0/B), 6.5(2.5/C+), 5.5(2.0/C), 5.0(1.5/D+), 4.0(1.0/D), <4.0(0.0/F)." },
    { id: "c4", title: "Tự nhẩm lại bài tính tay cho SV003", desc: "13 tín chỉ -> GPA 3.88 (50.5/13), ĐTB10 8.55 (111.1/13), Xuất sắc." },
    { id: "c5", title: "Giải thích được 3 chốt an toàn + Math.round", desc: "studentId == null, subject != null, totalCredits == 0, chia 100.0 (double)." },
    { id: "c6", title: "Nắm 4 kỹ thuật Swing trong GradePanel & MainFrame", desc: "StudentItem.toString(), isCellEditable=false, !getValueIsAdjusting(), ChangeListener->refreshData()." },
    { id: "c7", title: "Nắm 4 bước validate & Upsert trong GradeManager", desc: "Chưa chọn -> Rỗng -> NumberFormatException -> isValidScore [0..10] -> Upsert + defensive copy + split(\"\\\\|\", -1)." },
    { id: "c8", title: "Giải thích chuẩn xuất CSV & bug ẩn Locale.US", desc: "\\ufeff (UTF-8 BOM), try-with-resources, escapeCsv(), overload exportTableToCsv và Locale.US trong ReportService." },
    { id: "c9", title: "Trả lời trôi chảy ít nhất 18/22 câu vấn đáp (Phase 3)", desc: "Tự kiểm tra bằng nút \"Đã thuộc\" ở tab 22 Vấn đáp." },
    { id: "c10", title: "Biết hướng sửa nhanh toàn bộ 8 tình huống (Phase 4)", desc: "Đặc biệt chú ý Bài 1 (đổi ngưỡng + overload classify), Bài 2 (tín chỉ Đạt), Bài 3 (Locale.US), Bài 4 (Confirm)." },
    { id: "c11", title: "Dọn token ghp_ khỏi Git remote & pull main mới nhất", desc: "Chạy git remote set-url origin ... và git pull origin main trước khi vào phòng." },
    { id: "c12", title: "Nhớ lệnh trả code về ban đầu sau khi sửa trực tiếp", desc: "git restore . (nhớ dấu chấm!), thoát less trong Git Bash bằng phím Q." }
  ]
};
