import React, { Component } from 'react'

type State = {
    subjects: string[];
}

export default class Bai1 extends Component<{}, State> {
    subjects: string[] = ["Toán", "Văn", "Anh", "Hóa", "Sinh"];
  render() {
    return ( 
      <div className="min-h-screen flex flex-col items-center justify-center bg-gray-900">
        <h1 className="text-4xl font-bold text-white mb-8 flex items-center gap-2">
          <span className="text-5xl"></span> Danh sách môn học
        </h1>

        <div className="flex flex-col gap-4 w-80">
          {this.subjects.map((subject, index) => (
            <div
              key={index}
              className="bg-blue-100 text-center py-4 rounded-xl shadow-md hover:bg-blue-200 cursor-pointer transition"
            >
              {subject}
            </div>
          ))}
        </div>
      </div>
    )
  }
}
