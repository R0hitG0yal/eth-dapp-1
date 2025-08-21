"use client";
import { useState } from "react";
import { parseEther } from "viem";
import {
  useAccount,
  useBalance,
  useConnect,
  // useReadContract,
  useSendTransaction,
} from "wagmi";
// import { abi } from "./abi";

export default function Home() {
  const [to, setTo] = useState("");
  const { connectors, connect } = useConnect();
  const { address } = useAccount();
  const { data, isError, error, isPending, isSuccess, sendTransaction } =
    useSendTransaction();
  const balance = useBalance({
    address: address as `0x${string}`,
  });

  //Read only functions example:

  // const {
  //   data: Data,
  //   isLoading,
  //   error: err,
  // } = useReadContract({
  //   abi,
  //   address: "0xaddd620ea6d20f4f9c24fff3bc039e497cebedc2",
  //   functionName: "decimals",
  // });

  function sendEth() {
    // Ensure 'to' is a valid hex address string
    if (!to || !to.startsWith("0x") || to.length !== 42) {
      alert("Please enter a valid Ethereum address.");
      return;
    }
    sendTransaction({
      to: to as `0x${string}`,
      value: parseEther("0.01"),
    });
    console.log("hash", data);
  }

  return (
    <div className="m-4">
      {connectors.map((connector) => (
        <button
          className="bg-indigo-700 p-2 border-white rounded-4xl w-30 mr-4 my-2 "
          key={connector.uid ?? connector.id}
          onClick={() => connect({ connector })}
        >
          {connector.name}
        </button>
      ))}
      <br />
      <input
        type="text"
        className="bg-indigo-200 my-2 rounded-lg w-100 h-10 p-2 text-black"
        onChange={(e) => setTo(e.target.value)}
        value={to}
      />
      <br />
      <button
        className="bg-indigo-700 p-2 border-white rounded-4xl w-30 mr-4 my-2 "
        onClick={sendEth}
      >
        Send 0.1 eth
      </button>
      <br />
      Public Key: {address}
      <br />
      Balance: {balance.data?.formatted}
      <br />
      {isPending && <div>Transaction {data} pending...</div>}
      {isSuccess && <div>Transaction {data} confirmed!</div>}
      {isError && (
        <div>
          Transaction failed!
          <br />
          {error instanceof Error ? error.message : String(error)}
        </div>
      )}
      <br />
      {/* <div>
        {isLoading && <span>Loading...</span>}
        {err && (
          <span>Error: {err instanceof Error ? err.message : String(err)}</span>
        )}
        {Data !== undefined && Data !== null && <span> {String(Data)}</span>}
      </div> */}
    </div>
  );
}
