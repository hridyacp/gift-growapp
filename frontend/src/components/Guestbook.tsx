import React from "react";

export default function Guestbook({ vaultAddress }: { vaultAddress: string }) {
  const demoEntries = [
    { from: "0xAbc...1", msg: "Happy Birthday!", amount: "0.1 ETH", time: "2 days ago" },
    { from: "0xDef...2", msg: "Good luck at uni", amount: "0.5 ETH", time: "1 mo ago" }
  ];

  return (
    <div className="card p-4 rounded-xl">
      <h3 className="font-semibold">Guestbook</h3>
      <div className="mt-3 space-y-3">
        {demoEntries.map((e, i) => (
          <div key={i} className="p-3 rounded-lg bg-white/3">
            <div className="flex items-center justify-between">
              <div className="text-sm">{e.from}</div>
              <div className="text-sm text-slate-300">{e.time}</div>
            </div>
            <div className="mt-1 text-sm">
              {e.msg} — <span className="font-medium">{e.amount}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
