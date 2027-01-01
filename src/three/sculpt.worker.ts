import { sculptHead, type Order } from './sculpt';

self.onmessage = ({ data }: MessageEvent<Order>) => self.postMessage(sculptHead(data));
