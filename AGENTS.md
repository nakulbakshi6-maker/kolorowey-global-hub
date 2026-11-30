# Architecture rules

- Keep festive appearance gated by the shared festive hook and global theme class, so switching off or season expiry restores the standard site without altering its logo or permanent layout.
- Render the festive homepage ornament as vector artwork and semantic CSS tokens rather than embedding the reference screenshot, so the actual page remains interactive and adapts to screen size.
- Keep Careers role content, optional detail sections, and supplied metadata in one typed source shared by listings and slug-based detail pages; derive the opening count from it and omit unspecified metadata so additions stay consistent without invented details.- Campaign landing pages live as standalone unlinked routes with their own edge function and leads table, so campaign copy/tracking never touches the Contact form.
