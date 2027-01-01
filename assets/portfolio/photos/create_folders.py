from pathlib import Path

i = 4
for i in range(19, 22):
    Path(f"photo-{i:02d}").mkdir(exist_ok=True)