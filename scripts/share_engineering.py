"""Mirror the reviewed public case files only. Default is read-only comparison."""
import argparse
from pathlib import Path

SOURCE = Path(__file__).resolve().parents[1]
FILES = ('js/engineering-updates.js', 'js/engineering-cases.js', 'css/engineering-cases.css')

def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('destination', type=Path)
    parser.add_argument('--apply', action='store_true')
    args=parser.parse_args()
    target=args.destination.resolve()
    if (target/'CNAME').read_text().strip().lower() != 'it.kkeey.dev':
        parser.error('Expected IT portfolio checkout')
    drift=[]
    for rel in FILES:
        path=target/rel
        if path.resolve()!=path:
            parser.error('Symlink in destination')
        raw=(SOURCE/rel).read_bytes()
        if not path.exists() or path.read_bytes()!=raw:
            drift.append(rel)
            if args.apply:
                path.write_bytes(raw)
    if drift and not args.apply:
        raise SystemExit('Review differences in '+', '.join(drift))
    print('Updated: '+', '.join(drift) if drift else 'Shared components match.')

if __name__=='__main__':
    main()
