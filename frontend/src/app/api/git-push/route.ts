export const dynamic = 'force-dynamic';
import { NextResponse } from 'next/server';
import { exec } from 'child_process';
import { promisify } from 'util';

const execAsync = promisify(exec);

export async function GET() {
    let log = '';
    try {
        log += 'Running add... ';
        try {
            const add = await execAsync('git add .', { cwd: '../' });
            log += add.stdout;
        } catch(e) {}
        
        log += 'Running commit... ';
        try {
            const commit = await execAsync('git commit -m "fix: responsive flexbox layout mobile"', { cwd: '../' });
            log += commit.stdout;
        } catch (e) {
            log += String(e);
        }
        
        log += 'Running push... ';
        const push = await execAsync('git push origin HEAD', { cwd: '../' });
        log += push.stdout + ' ' + push.stderr;
        
        return NextResponse.json({ success: true, log });
    } catch (error) {
        return NextResponse.json({ success: false, log, error: String(error) });
    }
}
