import { Question } from './types';

export const questions: Question[] = [
  {
    question: "Khối lập phương và khối hộp chữ nhật đều có bao nhiêu đỉnh, bao nhiêu cạnh và bao nhiêu mặt?",
    options: [
      "6 đỉnh, 12 cạnh, 8 mặt",
      "8 đỉnh, 12 cạnh, 6 mặt",
      "8 đỉnh, 10 cạnh, 6 mặt",
      "12 đỉnh, 8 cạnh, 6 mặt"
    ],
    correctAnswer: 1,
    illustrationId: "dinh_canh_mat"
  },
  {
    question: "Khối lập phương có điểm gì đặc biệt nhất so với khối hộp chữ nhật?",
    options: [
      "Có 6 mặt đều là các hình vuông bằng nhau",
      "Có nhiều đỉnh hơn khối hộp chữ nhật",
      "Có các mặt bên là hình tròn",
      "Không có cạnh nào bằng nhau"
    ],
    correctAnswer: 0,
    illustrationId: "lap_phuong_vs_hop_chu_nhat"
  },
  {
    question: "Một chiếc khung sắt dạng khối hộp chữ nhật có các cạnh đứng màu xanh, các cạnh ngang màu đỏ. Có mấy cạnh được sơn màu xanh, mấy cạnh được sơn màu đỏ?",
    options: [
      "4 cạnh màu xanh, 8 cạnh màu đỏ",
      "4 cạnh màu xanh, 4 cạnh màu đỏ",
      "6 cạnh màu xanh, 6 cạnh màu đỏ",
      "8 cạnh màu xanh, 4 cạnh màu đỏ"
    ],
    correctAnswer: 0,
    illustrationId: "khung_sat"
  },
  {
    question: "Người ta lắp một tấm gỗ vừa khít vào mặt trước của chiếc khung sắt dạng khối hộp chữ nhật đó. Miếng gỗ cần lắp có dạng hình gì?",
    options: [
      "Hình tròn",
      "Hình tam giác",
      "Hình chữ nhật",
      "Hình vuông"
    ],
    correctAnswer: 2,
    illustrationId: "tam_go_mat_truoc"
  },
  {
    question: "Ở gần mỗi đỉnh của một chiếc hộp gỗ dạng khối lập phương, bác Hà chạm ba bông hoa. Hỏi bác Hà đã chạm tất cả bao nhiêu bông hoa?",
    options: [
      "12 bông hoa",
      "18 bông hoa",
      "24 bông hoa",
      "32 bông hoa"
    ],
    correctAnswer: 2,
    illustrationId: "bong_hoa_lap_phuong"
  }
];
