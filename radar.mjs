const RANGE_CM = 1000;

// Unreal coordinates are in centimeters. Yaw is in degrees.
export function radarContacts(player, targets) {
  const yaw = player.yaw * Math.PI / 180;
  const cos = Math.cos(yaw);
  const sin = Math.sin(yaw);
  const contacts = [];

  for (const target of targets) {
    if (!target.alive || !['hostile', 'friendly'].includes(target.attitude)) {
      continue;
    }

    const dx = target.x - player.x;
    const dy = target.y - player.y;
    const distance = Math.hypot(dx, dy);
    if (distance > RANGE_CM) {
      continue;
    }

    contacts.push({
      id: target.id,
      right: (-dx * sin + dy * cos) / RANGE_CM,
      forward: (dx * cos + dy * sin) / RANGE_CM,
      distanceMeters: distance / 100,
      color: target.attitude === 'hostile' ? 'red' : 'green',
    });
  }

  return contacts;
}
