declare module "timer" {
    namespace Timer {
        /**
         * Repeatedly calls a function with a fixed time delay between each call.
         * @param callback The function to execute.
         * @param delay The interval in milliseconds between calls.
         * @param param An optional parameter to pass to the callback function.
         * @returns An ID identifying the interval ticker.
         */
        function repeat(callback: (id: number, param?: any) => void, delay: number, param?: any): number;

        /**
         * Calls a function after a specified delay.
         * @param callback The function to execute.
         * @param delay The delay in milliseconds before executing.
         * @param param An optional parameter to pass to the callback function.
         * @returns An ID identifying the one-shot timer.
         */
        function delay(callback: (id: number, param?: any) => void, delay: number, param?: any): number;

        /**
         * Cancels a repeating or delayed timer.
         * @param id The timer ID returned by repeat() or delay().
         */
        function clear(id: number): void;
    }
    export default Timer;
}