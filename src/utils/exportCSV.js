
export const exportAttendanceCSV = (records, students, subjects) => {
  if (!records || records.length === 0) {
    alert("No attendance records available to export!");
    return;
  }

  const csvHeaders = [
    "Student ID",
    "Student Name",
    "Department",
    "Semester",
    "Section",
    "Subject",
    "Date",
    "Status",
  ];

  const csvRows = records.map((record) => {
    const student = students.find(
      (item) => item.studentId === record.studentId
    );

    const subject = subjects.find(
      (item) => item.id === record.subjectId
    );

    return [
      record.studentId,
      student?.name || "Unknown",
      student?.department || "",
      student?.semester || "",
      student?.section || "",
      subject?.name || record.subjectId,
      record.date,
      record.status,
    ];
  });

  const escapeCSV = (value) => {
    const text = String(value ?? "");
    return `"${text.replace(/"/g, '""')}"`;
  };

  const csvContent = [
    csvHeaders,
    ...csvRows,
  ]
    .map((row) => row.map(escapeCSV).join(","))
    .join("\n");

  const blob = new Blob(
    ["\uFEFF" + csvContent],
    { type: "text/csv;charset=utf-8;" }
  );

  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");

  link.href = url;
  link.download = "student-attendance-report.csv";

  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);

  URL.revokeObjectURL(url);
};
