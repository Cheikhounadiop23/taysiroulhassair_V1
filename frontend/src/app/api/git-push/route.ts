import { NextResponse } from 'next/server';
import { exec } from 'child_process';
import { promisify } from 'util';

const execAsync = promisify(exec);

export async function GET() {
    try {
        await execAsync('git add .');
        try {
            await execAsync('git commit -m "fix: mise en page mobile de la sidebar et filtres actualites"');
        } catch (e) {
            // Might fail if there's nothing to commit
            console.log("Commit skipped or error: ", e);
        }
        const { stdout: pushOut } = await execAsync('git push');
        
        return NextResponse.json({ success: true, output: pushOut });
    } catch (error) {
        return NextResponse.json({ success: false, error: String(error) }, { status: 500 });
    }
}
